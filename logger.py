import logging
import logging.handlers
import os
from datetime import datetime
from typing import Optional, Dict
from logging.handlers import RotatingFileHandler

from config import config
from constants import *

# Configure default logging settings
DEFAULT_LOG_FORMAT = '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
DEFAULT_LOG_LEVEL = logging.DEBUG
DEFAULT_LOG_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "logs")
DEFAULT_MAX_BYTES = 10 * 1024 * 1024  # 10MB
DEFAULT_BACKUP_COUNT = 5

# Create logs directory if it doesn't exist
os.makedirs(DEFAULT_LOG_DIR, exist_ok=True)

# Dictionary to store logger instances
_loggers: Dict[str, logging.Logger] = {}

class Logger:
    """Manages application logging."""
    
    def __init__(self, name: str = "AMS"):
        self.logger = logging.getLogger(name)
        self.setup_logger()

    def setup_logger(self) -> None:
        """Configure logger with file and console handlers."""
        # Clear any existing handlers
        self.logger.handlers = []
        
        # Set log level
        log_level = getattr(logging, config.get("logging", "level", "INFO"))
        self.logger.setLevel(log_level)

        # Create formatters
        file_formatter = logging.Formatter(
            '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
        )
        console_formatter = logging.Formatter(
            '%(asctime)s - %(levelname)s - %(message)s'
        )

        # File handler with rotation
        log_file = config.get("logging", "file", "ams.log")
        max_bytes = config.get("logging", "max_size", 5242880)  # 5MB
        backup_count = config.get("logging", "backup_count", 5)
        
        file_handler = logging.handlers.RotatingFileHandler(
            log_file,
            maxBytes=max_bytes,
            backupCount=backup_count
        )
        file_handler.setFormatter(file_formatter)
        self.logger.addHandler(file_handler)

        # Console handler
        console_handler = logging.StreamHandler()
        console_handler.setFormatter(console_formatter)
        self.logger.addHandler(console_handler)

    def log_event(self, 
                  event_type: str,
                  message: str,
                  user_id: Optional[int] = None,
                  key_id: Optional[int] = None,
                  activity_id: Optional[int] = None) -> None:
        """Log an event with additional context."""
        context = {
            'timestamp': datetime.now().isoformat(),
            'event_type': event_type,
            'user_id': user_id,
            'key_id': key_id,
            'activity_id': activity_id
        }
        self.logger.info(f"{message} | Context: {context}")

    def debug(self, message: str) -> None:
        """Log debug message."""
        self.logger.debug(message)

    def info(self, message: str) -> None:
        """Log info message."""
        self.logger.info(message)

    def warning(self, message: str) -> None:
        """Log warning message."""
        self.logger.warning(message)

    def error(self, message: str, exc_info: bool = True) -> None:
        """Log error message."""
        self.logger.error(message, exc_info=exc_info)

    def critical(self, message: str, exc_info: bool = True) -> None:
        """Log critical message."""
        self.logger.critical(message, exc_info=exc_info)

def get_logger(name: str) -> logging.Logger:
    """Get a configured logger instance.
    
    Args:
        name: The name of the logger
        
    Returns:
        A configured logger instance
    """
    if name in _loggers:
        return _loggers[name]
        
    logger = logging.getLogger(name)
    logger.setLevel(DEFAULT_LOG_LEVEL)
    
    # Create formatters
    file_formatter = logging.Formatter(DEFAULT_LOG_FORMAT)
    console_formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
    
    # Create and configure file handler
    log_file = os.path.join(DEFAULT_LOG_DIR, f"{name}_{datetime.now().strftime('%Y%m%d')}.log")
    file_handler = RotatingFileHandler(
        log_file,
        maxBytes=DEFAULT_MAX_BYTES,
        backupCount=DEFAULT_BACKUP_COUNT
    )
    file_handler.setLevel(DEFAULT_LOG_LEVEL)
    file_handler.setFormatter(file_formatter)
    
    # Create and configure console handler
    console_handler = logging.StreamHandler()
    console_handler.setLevel(logging.INFO)
    console_handler.setFormatter(console_formatter)
    
    # Add handlers to logger
    logger.addHandler(file_handler)
    logger.addHandler(console_handler)
    
    # Store logger instance
    _loggers[name] = logger
    
    return logger

def set_log_level(logger_name: str, level: int) -> None:
    """Set the logging level for a specific logger.
    
    Args:
        logger_name: Name of the logger to configure
        level: Logging level to set
    """
    if logger_name in _loggers:
        _loggers[logger_name].setLevel(level)
        for handler in _loggers[logger_name].handlers:
            handler.setLevel(level)

def get_log_level(logger_name: str) -> Optional[int]:
    """Get the current logging level for a specific logger.
    
    Args:
        logger_name: Name of the logger to check
        
    Returns:
        Current logging level if logger exists, None otherwise
    """
    if logger_name in _loggers:
        return _loggers[logger_name].level
    return None

def cleanup_loggers() -> None:
    """Cleanup all logger instances."""
    for logger in _loggers.values():
        for handler in logger.handlers[:]:
            handler.close()
            logger.removeHandler(handler)
    _loggers.clear()

# Create default logger instance
logger = get_logger(__name__) 