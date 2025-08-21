import requests
import json
import time
from typing import Any, Dict, List, Optional
from datetime import datetime
import os
from threading import Lock
from functools import wraps
from contextlib import contextmanager

from config import config
from logger import logger
from database import db
from constants import *
from model import AMS_Event_Log, AMS_Event_Types, AMS_Users, AMS_Cabinet, AMS_Site, AMS_Access_Log, AMS_Activity_Progress_Status

def check_activity_in_progress(func):
    @wraps(func)
    def wrapper(self, session, *args, **kwargs):
        if self._is_activity_in_progress(session):
            logger.info(f"Skipping {func.__name__} due to ongoing activity")
            return None
        return func(self, session, *args, **kwargs)
    return wrapper

@contextmanager
def mutex_lock(mutex):
    try:
        mutex.acquire()
        yield
    finally:
        mutex.release()

class APIManager:
    """Manages all API communications with the server."""
    
    def __init__(self):
        """Initialize API manager."""
        self.base_url = config.get("api", "base_url")
        self.timeout = config.get("api", "timeout")
        self.retry_attempts = config.get("api", "retry_attempts")
        self.timezone = pytz.timezone(config.get("system", "timezone"))
        self.mutex = Lock()
        self.current_activity_ids = []

    def _make_request(self, method: str, endpoint: str, data: Optional[Dict] = None, params: Optional[Dict] = None) -> Optional[Dict]:
        """Make API request with retry logic."""
        url = f"{self.base_url}{endpoint}"
        attempt = 0
        
        while attempt < self.retry_attempts:
            try:
                response = requests.request(
                    method=method,
                    url=url,
                    json=data,
                    params=params,
                    timeout=self.timeout
                )
                response.raise_for_status()
                return response.json()
            except requests.exceptions.RequestException as e:
                attempt += 1
                if attempt == self.retry_attempts:
                    logger.error(f"API request failed after {self.retry_attempts} attempts: {e}")
                    return None
                time.sleep(10)
        return None

    @check_activity_in_progress
    def post_cabinet_status(self, session) -> None:
        """Post cabinet status to server."""
        with mutex_lock(self.mutex):
            try:
                cabinet_id = self._get_cabinet_id(session)
                if not cabinet_id:
                    return

                status_data = {
                    "CABINET_ID": cabinet_id,
                    "RO_NAME": self._get_ro_name(session),
                    "RO_CODE": self._get_cabinet_name(session),
                    "LAST_PING_TS": str(datetime.now(self.timezone)),
                    "LAST_KEY_ACTIVITY": self._get_last_key_activity(session),
                    "LAST_LOGIN": self._get_last_login(session),
                    "BATTERY_CHARGE_PC": str(self._get_battery_charge()),
                    "MAIN_DOOR_STATUS": self._get_door_status()
                }

                response = self._make_request(
                    "POST",
                    "/api/Cabinet/AMSC-Cabinet-Status",
                    data=status_data
                )
                
                if response and response.get("status") == 200:
                    logger.info("Cabinet status posted successfully")
                else:
                    logger.error(f"Failed to post cabinet status: {response.get('message') if response else 'No response'}")
            except Exception as e:
                logger.error(f"Error posting cabinet status: {e}")
                raise

    @check_activity_in_progress
    def post_users(self, session) -> None:
        """Post users to server."""
        with mutex_lock(self.mutex):
            try:
                users_data = []
                cabinet_id = self._get_cabinet_id(session)
                
                users = session.query("AMS_Users").all()
                for user in users:
                    try:
                        user_data = {
                            "CABINET_ID": cabinet_id,
                            "USER_ID": int(user.id),
                            "USER_NAME": user.name,
                            "USER_EMAIL": user.email,
                            "USER_MOBILE": str(user.mobileNumber) if user.mobileNumber else None,
                            "USER_VALIDITY_FROM": str(user.validityFrom.date()) if user.validityFrom else None,
                            "USER_VALIDITY_TO": str(user.validityTo.date()) if user.validityTo else None,
                            "USER_AMS_PIN": str(user.pinCode) if user.pinCode else None,
                            "USER_IS_ACTIVE": "1" if user.isActiveInt == 1 else "0",
                            "USER_CARD_NO": str(user.cardNo) if user.cardNo else None,
                            "USER_FP_TEMPLATE": None,
                            "USER_LAST_LOGIN_TIMESTAMP": str(user.lastLoginDate) if user.lastLoginDate else None
                        }
                        users_data.append(user_data)
                    except Exception as e:
                        logger.error(f"Error processing user {user.id}: {e}")
                        continue

                response = self._make_request(
                    "POST",
                    "/api/Cabinet/AMSC-Config-Users",
                    data=users_data
                )
                
                if response and response.get("status") == 200:
                    logger.info("Users posted successfully")
                else:
                    logger.error(f"Failed to post users: {response.get('message') if response else 'No response'}")
            except Exception as e:
                logger.error(f"Error posting users: {e}")
                raise

    def post_event_logs(self, session) -> None:
        """Post event logs to server."""
        if self._is_activity_in_progress(session):
            logger.info("Skipping event log sync due to ongoing activity")
            return

        self.mutex.acquire()
        try:
            cabinet_id = self._get_cabinet_id(session)
            event_logs = session.query("AMS_Event_Log").filter(
                AMS_Event_Log.is_posted == 0,
                AMS_Event_Log.access_log_id.in_(tuple(self.current_activity_ids))
            ).all()

            self.current_activity_ids = []
            event_logs_data = []

            for elog in event_logs:
                try:
                    event_type = session.query("AMS_Event_Types").filter(
                        AMS_Event_Types.eventId == elog.eventId
                    ).first()

                    log_data = {
                        "CABINET_ID": cabinet_id,
                        "EVENT_LOG_ID": elog.id,
                        "ACCESS_LOG_ID": elog.access_log_id,
                        "EVENT_ID": elog.eventId,
                        "EVENT_DESC": str(event_type.eventDescription) if event_type.eventDescription else None,
                        "LOGIN_TYPE": str(elog.loginType) if elog.loginType else None,
                        "EVENT_TS": str(elog.timeStamp),
                        "EVENT_TYPE": elog.event_type,
                        "ACK_STATUS": str(elog.acknowledgeStatus) if elog.acknowledgeStatus else None,
                        "ACK_TIME": str(elog.acknowledgeAt) if elog.acknowledgeAt else None
                    }
                    event_logs_data.append(log_data)
                except Exception as e:
                    logger.error(f"Error processing event log {elog.id}: {e}")
                    continue

            response = self._make_request(
                "POST",
                "/api/Cabinet/AMSC-CABINET-EVENT-LOG",
                data=event_logs_data
            )
            
            if response and response.get("status") == 200:
                for elog in event_logs:
                    elog.is_posted = 1
                    session.commit()
                logger.info(f"{len(event_logs)} event logs posted successfully")
            else:
                logger.error("Failed to post event logs")
        except Exception as e:
            logger.error(f"Error posting event logs: {e}")
        finally:
            self.mutex.release()

    def post_activity_logs(self, session) -> None:
        """Post activity logs to server."""
        if self._is_activity_in_progress(session):
            logger.info("Skipping activity log sync due to ongoing activity")
            return

        self.mutex.acquire()
        try:
            cabinet_id = self._get_cabinet_id(session)
            activity_logs = session.query("AMS_Access_Log").filter(
                AMS_Access_Log.is_posted == 0
            ).limit(5).all()

            activity_logs_data = []
            for activity_log in activity_logs:
                try:
                    user = session.query("AMS_Users").filter(
                        AMS_Users.id == activity_log.signInUserId
                    ).first()

                    log_data = {
                        "CABINET_ID": cabinet_id,
                        "ACCESS_LOG_ID": activity_log.id,
                        "SIGNIN_TIME": str(activity_log.signInTime) if activity_log.signInTime else None,
                        "SIGNIN_MODE": activity_log.signInMode,
                        "SIGNIN_FAILED": activity_log.signInFailed,
                        "SIGNIN_SUCCEEDED": activity_log.signInSucceed,
                        "SIGNIN_USER_ID": activity_log.signInUserId,
                        "SIGNIN_USER_NAME": user.name if user else "",
                        "ACTIVITY_CODE_ENTRY_TIME": str(activity_log.activityCodeEntryTime) if activity_log.activityCodeEntryTime else None,
                        "ACTIVITY_CODE": activity_log.activityCode,
                        "DOOR_OPEN_TIME": str(activity_log.doorOpenTime) if activity_log.doorOpenTime else None,
                        "KEYS_ALLOWED": str(activity_log.keysAllowed) if activity_log.keysAllowed else None,
                        "KEYS_TAKEN": str(activity_log.keysTaken).strip("[]") if activity_log.keysTaken else "No keys has been taken out",
                        "KEYS_RETURNED": str(activity_log.keysReturned).strip("[]") if activity_log.keysReturned else "No keys has been returned",
                        "DOOR_CLOSED_TIME": str(activity_log.doorCloseTime) if activity_log.doorCloseTime else None,
                        "EVENT_TYPE_ID": activity_log.event_type_id
                    }
                    self.current_activity_ids.append(activity_log.id)
                    activity_logs_data.append(log_data)
                except Exception as e:
                    logger.error(f"Error processing activity log {activity_log.id}: {e}")
                    continue

            response = self._make_request(
                "POST",
                "/api/Cabinet/AMSC-Cabinet-Activity-Log",
                data=activity_logs_data
            )
            
            if response and response.get("status") == 200:
                for activity_log in activity_logs:
                    activity_log.is_posted = 1
                    session.commit()
                logger.info(f"{len(activity_logs)} activity logs posted successfully")
            else:
                logger.error("Failed to post activity logs")
        except Exception as e:
            logger.error(f"Error posting activity logs: {e}")
        finally:
            self.mutex.release()

    def check_for_updates(self) -> Optional[Dict]:
        """Check for system updates."""
        try:
            cabinet_id = self._get_cabinet_id(db.get_session())
            current_version = 1.0  # TODO: Get actual version
            
            response = self._make_request(
                "GET",
                "/api/Cabinet/AMSC-Check-Updates",
                params={
                    "cabinet_id": cabinet_id,
                    "current_version": current_version
                }
            )
            
            if response and response.get("status") == 200:
                return response
            return None
        except Exception as e:
            logger.error(f"Error checking for updates: {e}")
            return None

    def _is_activity_in_progress(self, session) -> bool:
        """Check if any activity is in progress."""
        try:
            activity_status = session.query("AMS_Activity_Progress_Status").filter(
                AMS_Activity_Progress_Status.id == 1
            ).first()
            return bool(activity_status and activity_status.is_active)
        except Exception as e:
            logger.error(f"Error checking activity status: {e}")
            return False

    def _get_cabinet_id(self, session) -> Optional[str]:
        """Get cabinet ID."""
        try:
            cabinet = session.query("AMS_Cabinet").first()
            return str(cabinet.id) if cabinet else None
        except Exception as e:
            logger.error(f"Error getting cabinet ID: {e}")
            return None

    def _get_ro_name(self, session) -> str:
        """Get RO name."""
        try:
            site = session.query("AMS_Site").first()
            return site.siteName if site else ""
        except Exception as e:
            logger.error(f"Error getting RO name: {e}")
            return ""

    def _get_cabinet_name(self, session) -> str:
        """Get cabinet name."""
        try:
            cabinet = session.query("AMS_Cabinet").first()
            return cabinet.cabinetName if cabinet else ""
        except Exception as e:
            logger.error(f"Error getting cabinet name: {e}")
            return ""

    def _get_last_key_activity(self, session) -> str:
        """Get last key activity timestamp."""
        try:
            latest_event = session.query("AMS_Event_Log").order_by(
                AMS_Event_Log.timeStamp.desc()
            ).limit(1).first()
            return str(latest_event.timeStamp) if latest_event else ""
        except Exception as e:
            logger.error(f"Error getting last key activity: {e}")
            return ""

    def _get_last_login(self, session) -> str:
        """Get last login timestamp."""
        try:
            last_login = session.query("AMS_Access_Log").filter(
                AMS_Access_Log.signInSucceed == 1
            ).order_by(AMS_Access_Log.signInTime.desc()).limit(1).first()
            return str(last_login.signInTime) if last_login else ""
        except Exception as e:
            logger.error(f"Error getting last login: {e}")
            return ""

    def _get_battery_charge(self) -> int:
        """Get battery charge percentage."""
        try:
            with open('bms.dat', 'r') as f:
                data = f.readline().split(',')
                return int(data[1]) if len(data) > 1 else -1
        except Exception as e:
            logger.error(f"Error getting battery charge: {e}")
            return -1

    def _get_door_status(self) -> bool:
        """Get door status."""
        try:
            from hardware import hardware
            return hardware.get_door_status()
        except Exception as e:
            logger.error(f"Error getting door status: {e}")
            return False

# Create global instance
api = APIManager() 