import logging
import time
import ctypes
import can  # Add python-can import
from typing import Optional, List, Dict, Any
from datetime import datetime
import pytz
from logger import logger

logger = logging.getLogger(__name__)

class HardwareError(Exception):
    """Base exception for hardware-related errors."""
    pass

class CANBusError(HardwareError):
    """Exception raised for CAN bus communication errors."""
    pass

class DoorLockError(HardwareError):
    """Exception raised for door lock operation errors."""
    pass

class HardwareManager:
    def __init__(self):
        self.timezone = pytz.timezone('Asia/Kolkata')
        self._initialize_hardware()
        self._door_state = False
        self._led_states: Dict[int, Dict[int, int]] = {}
        self._key_states: Dict[int, Dict[int, bool]] = {}

    def _initialize_hardware(self) -> None:
        """Initialize all hardware components."""
        try:
            # Initialize CAN bus
            self._init_can_bus()
            
            # Initialize door lock
            self._init_door_lock()
            
            # Initialize LED controller
            self._init_led_controller()
            
            # Initialize buzzer
            self._init_buzzer()
            
            logger.info("Hardware initialization completed successfully")
        except Exception as e:
            logger.error(f"Hardware initialization failed: {e}")
            raise HardwareError(f"Failed to initialize hardware: {e}")

    def _init_can_bus(self) -> None:
        """Initialize CAN bus communication."""
        try:
            self.bus = can.Bus(channel="can0", bustype="socketcan", bitrate=125000)
            self.buffer = can.BufferedReader()
            self.notifier = can.Notifier(self.bus, [self._get_message, self.buffer])
            logger.info("CAN bus initialized successfully")
        except Exception as e:
            raise CANBusError(f"Failed to initialize CAN bus: {e}")

    def _init_door_lock(self) -> None:
        """Initialize door lock controller."""
        try:
            self.lib_door_lock = ctypes.CDLL("libKeyStrip.so")
            self.lib_door_lock.canInit.argtypes = []
            self.lock_fd = self.lib_door_lock.canInit()
            time.sleep(2)  # Allow hardware to stabilize
            logger.info("Door lock controller initialized successfully")
        except Exception as e:
            raise DoorLockError(f"Failed to initialize door lock: {e}")

    def _init_led_controller(self) -> None:
        """Initialize LED controller."""
        try:
            self.lib_led = ctypes.CDLL("libDisplay.so")
            self.lib_led.displayInit.argtypes = []
            self.lib_led.displayInit()
            logger.info("LED controller initialized successfully")
        except Exception as e:
            raise HardwareError(f"Failed to initialize LED controller: {e}")

    def _init_buzzer(self) -> None:
        """Initialize buzzer controller."""
        try:
            self.lib_buzzer = ctypes.CDLL("libBuzzer.so")
            self.lib_buzzer.setBuzzerOn.argtypes = []
            self.lib_buzzer.setBuzzerOff.argtypes = []
            logger.info("Buzzer controller initialized successfully")
        except Exception as e:
            raise HardwareError(f"Failed to initialize buzzer: {e}")

    def set_door_state(self, state: bool) -> None:
        """Set door lock state."""
        try:
            if state != self._door_state:
                self.lib_door_lock.setKeyBoxLock(self.lock_fd, 1, 1, 0 if state else 1)
                self._door_state = state
                logger.info(f"Door state changed to: {'unlocked' if state else 'locked'}")
        except Exception as e:
            raise DoorLockError(f"Failed to set door state: {e}")

    def get_door_state(self) -> bool:
        """Get current door state."""
        try:
            return self.lib_door_lock.getDoorSensorStatus1() == 0
        except Exception as e:
            raise DoorLockError(f"Failed to get door state: {e}")

    def set_led_state(self, strip_id: int, slot_id: int, state: int) -> None:
        """Set LED state for a specific position."""
        try:
            if strip_id not in self._led_states:
                self._led_states[strip_id] = {}
            self._led_states[strip_id][slot_id] = state
            self.lib_led.set_single_LED_state(strip_id, slot_id, state)
            logger.debug(f"LED state set for strip {strip_id}, slot {slot_id}: {state}")
        except Exception as e:
            raise HardwareError(f"Failed to set LED state: {e}")

    def get_led_state(self, strip_id: int, slot_id: int) -> int:
        """Get current LED state for a specific position."""
        return self._led_states.get(strip_id, {}).get(slot_id, 0)

    def set_buzzer(self, state: bool) -> None:
        """Set buzzer state."""
        try:
            if state:
                self.lib_buzzer.setBuzzerOn()
            else:
                self.lib_buzzer.setBuzzerOff()
            logger.debug(f"Buzzer state set to: {state}")
        except Exception as e:
            raise HardwareError(f"Failed to set buzzer state: {e}")

    def cleanup(self) -> None:
        """Cleanup hardware resources."""
        try:
            self.lib_led.displayClose()
            self.bus.shutdown()
            logger.info("Hardware cleanup completed successfully")
        except Exception as e:
            logger.error(f"Hardware cleanup failed: {e}")
            raise HardwareError(f"Failed to cleanup hardware: {e}")

    def __del__(self):
        """Destructor to ensure proper cleanup."""
        try:
            self.cleanup()
        except:
            pass 