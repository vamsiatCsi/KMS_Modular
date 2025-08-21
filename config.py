import os
import json
from pathlib import Path
from typing import Any, Dict, Optional

class ConfigManager:
    """Manages system configuration and settings."""
    
    def __init__(self, config_path: str = "config.json"):
        self.config_path = config_path
        self.config: Dict[str, Any] = {}
        self.load_config()

    def load_config(self) -> None:
        """Load configuration from file or create default if not exists."""
        if os.path.exists(self.config_path):
            try:
                with open(self.config_path, 'r') as f:
                    self.config = json.load(f)
            except Exception as e:
                print(f"Error loading config: {e}")
                self.create_default_config()
        else:
            self.create_default_config()

    def create_default_config(self) -> None:
        """Create default configuration."""
        self.config = {
            "database": {
                "uri": "sqlite:///ams.db",
                "echo": False
            },
            "hardware": {
                "can_channel": "can0",
                "can_bitrate": 125000,
                "display_port": "/dev/ttyUSB0",
                "buzzer_port": "/dev/ttyUSB1",
                "door_lock_port": "/dev/ttyUSB2"
            },
            "api": {
                "base_url": "https://amsenterprise.jiobp.com",
                "timeout": 10,
                "retry_attempts": 3
            },
            "logging": {
                "level": "INFO",
                "file": "ams.log",
                "max_size": 5242880,  # 5MB
                "backup_count": 5
            },
            "security": {
                "session_timeout": 300,  # 5 minutes
                "max_login_attempts": 3,
                "password_min_length": 8
            },
            "system": {
                "timezone": "Asia/Kolkata",
                "update_check_interval": 1800,  # 30 minutes
                "status_report_interval": 120,  # 2 minutes
                "activity_sync_interval": 70,  # 70 seconds
                "event_sync_interval": 80  # 80 seconds
            }
        }
        self.save_config()

    def save_config(self) -> None:
        """Save current configuration to file."""
        try:
            with open(self.config_path, 'w') as f:
                json.dump(self.config, f, indent=4)
        except Exception as e:
            print(f"Error saving config: {e}")

    def get(self, section: str, key: str, default: Any = None) -> Any:
        """Get configuration value."""
        try:
            return self.config[section][key]
        except KeyError:
            return default

    def set(self, section: str, key: str, value: Any) -> None:
        """Set configuration value."""
        if section not in self.config:
            self.config[section] = {}
        self.config[section][key] = value
        self.save_config()

    def get_section(self, section: str) -> Dict[str, Any]:
        """Get entire configuration section."""
        return self.config.get(section, {})

    def update_section(self, section: str, values: Dict[str, Any]) -> None:
        """Update entire configuration section."""
        self.config[section] = values
        self.save_config()

# Create global config instance
config = ConfigManager()

# Export commonly used settings
DATABASE_URI = "sqlite:////home/ams-core/csiams.dev.sqlite"
CAN_CHANNEL = config.get("hardware", "can_channel")
CAN_BITRATE = config.get("hardware", "can_bitrate")
API_BASE_URL = config.get("api", "base_url")
LOG_LEVEL = config.get("logging", "level")
LOG_FILE = config.get("logging", "file")
TIMEZONE = config.get("system", "timezone")


# API settings
TIMEOUT = 10

# File paths
LOGFILE_PATH = "/home/apicalls_logfile.log"
