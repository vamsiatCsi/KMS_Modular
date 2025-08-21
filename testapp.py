#! /usr/bin/python3
from __future__ import print_function
import sys
import threading
import subprocess
import os
import ctypes
from amscan import *
from ctypes import c_ulonglong
from time import sleep
try:
    import thread
except ImportError:
    import _thread as thread

import pytz
from datetime import date, datetime

KEY_DICT = {"2": 1, "5": 2, "8": 3, "3": 4, "6": 5, "9": 6, "4": 7, "7": 8, "10": 9, "108": 0, "103": "F1", "479": "F2"\
            , "28": ".", "465": "UP", "11": "DN", "55": "ENTER"}

# current_date = datetime.now(tz_IN).strftime('%d-%m-%Y %H:%M')


def main():
    while True:
        # Initialize 16x2 LCD DISPLAY
        lib_display = ctypes.CDLL("libDisplay.so")
        lib_display.displayDefaultLoginMessage.argtypes = []
        lib_display.displayStringWithPosition.argtypes = [ctypes.c_char_p, ctypes.c_int, ctypes.c_int]
        lib_display.displayString.argtypes = [ctypes.c_char_p, ctypes.c_int]
        lib_display.displayClear.argtypes = []
        lib_display.displayInit.argtypes = []
        lib_display.displayClose.argtypes = []
        lib_display.displayInit()

        # Initialize KEY-PAD
        lib_keypad = ctypes.CDLL("libKeypad.so")
        lib_keypad.keypadInit.argtypes = []
        lib_keypad.keypadHandler.argtypes = [ctypes.c_int]
        lib_keypad.keypadClose.argtypes = [ctypes.c_int]
        FD_KEYPAD = lib_keypad.keypadInit()

        # initialize buzzer
        lib_Buzzer = ctypes.CDLL("libBuzzer.so")
        lib_Buzzer.setBuzzerOn.argtypes = []
        lib_Buzzer.setBuzzerOff.argtypes = []

        # Initialize BATTERY
        lib_battery = ctypes.CDLL('libBattery.so')
        lib_battery.getBatteryPercentage.argtypes = []
        lib_battery.bmsInit.argtypes = []
        lib_battery.getCardDetails.argtypes = []
        lib_battery.getCardDetails.restype = ctypes.c_ulonglong
        lib_battery.bmsInit()
        sleep(1)

        #Lock
        # lib_KeyboxLock = ctypes.CDLL("libKeyboxLock.so")
        # lib_KeyboxLock.getDoorSensorStatus1.argtypes = []
        # lib_KeyboxLock.setKeyBoxLock.argtypes = [ctypes.c_int]
        # lib_KeyboxLock.getDoorSensorStatus1.argtypes = []

        lib_display.displayClear()
        lib_display.displayString("TEST APPLICATION".encode('utf-8'), 1)
        lib_display.displayString("Choose option".encode('utf-8'), 2)
        key = lib_keypad.keypadHandler(FD_KEYPAD)
        key_str = str(KEY_DICT[str(key)])
        print(key_str)
        if key_str == "1":
            # Clear screen and display welcome message
            print("Starting display/keypad testing script...")
            lib_display.displayClear()
            sleep(2)

            while True:
                lib_display.displayString("Press any key".encode('utf-8'), 1)
                key_pressed = lib_keypad.keypadHandler(FD_KEYPAD)
                key_pressed_str = str(KEY_DICT[str(key_pressed)])
                lib_display.displayClear()
                if key_pressed_str == 'F1':
                    lib_display.displayClear()
                    lib_display.displayString("".encode('utf-8'), 1)
                    lib_display.displayString(key_pressed_str.encode('utf-8'), 2)
                    break
                lib_display.displayClear()
                lib_display.displayString("Key pressed".encode('utf-8'),1)
                lib_display.displayString(key_pressed_str.encode('utf-8'), 2)
                sleep(1)
            lib_display.displayClear()
            lib_display.displayString("Keypad & Display".encode('utf-8'), 1)
            lib_display.displayString("Working".encode('utf-8'), 2)
            print("Testing keypad and display done")

        elif key_str == "2":
            print("Starting buzzer test script...")
            print("Buzzer is ON")
            lib_Buzzer.setBuzzerOn()
            sleep(3)
            lib_Buzzer.setBuzzerOff()
            lib_display.displayClear()
            lib_display.displayString("buzzer is".encode('utf-8'), 1)
            lib_display.displayString("working".encode('utf-8'), 2)
            print("Buzzer is now OFF")

        elif key_str == "3":
            ams_can = AMS_CAN()
            sleep(0.5)
            print("Starting solenoid lock test script...")
            ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 1)
            lib_KeyboxLock = ctypes.CDLL("libKeyboxLock.so")
            lib_KeyboxLock.getDoorSensorStatus1.argtypes = []
            lib_display.displayClear()
            lib_display.displayString("Testing solenoid".encode('utf-8'), 1)
            ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 1)
            sleep(0.5)
            lib_display.displayClear()
            lib_display.displayString("Locking now".encode('utf-8'), 1)
            ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 0)
            sleep(0.5)
            lib_display.displayClear()
            lib_display.displayString("Unlocking now".encode('utf-8'), 1)
            ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 1)
            sleep(0.5)
            lib_display.displayClear()
            lib_display.displayString("Locking now".encode('utf-8'), 1)
            ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 0)
            sleep(0.5)
            lib_display.displayClear()
            lib_display.displayString("Lock checked".encode('utf-8'), 1)

        elif key_str == "4":
            print("Starting card reader test script...")
            lib_display.displayClear()
            lib_display.displayString("Show card".encode('utf-8'), 1)
            sleep(2)
            while True:
                card_info = lib_battery.getCardDetails()
                print("\nCard no is : " + str(card_info))
                lib_display.displayClear()
                lib_display.displayString("Card no. is".encode('utf-8'), 1)
                lib_display.displayString(str(card_info).encode('utf-8'), 2)
                sleep(1)
                if card_info > 0:
                    break

        elif key_str == "5":
            print("Starting biometric test script...")
            if os.path.exists("frame_Ex.bmp"):
                os.remove("frame_Ex.bmp")
                print("file removed")
            else:
                print("The file does not exist")

            print("PLease place finger on scanner...")
            lib_display.displayClear()
            lib_display.displayString("Scan finger".encode('utf-8'), 1)

            return_val = subprocess.run("./ftrScanAPI_Ex")
            print("Return value from ftrScanAPI : " + str(return_val))
            returnstr = 'returncode=0'
            timesec = 0
            while timesec < 60:
                if returnstr in str(return_val):
                    print("Success")
                    lib_display.displayClear()
                    lib_display.displayString("Bio. is working".encode('utf-8'), 1)
                else:
                    print("Try again")
                    lib_display.displayClear()
                    lib_display.displayString("Bio. not working".encode('utf-8'), 1)
                timesec += 1

        elif key_str == "6":
            ams_can = AMS_CAN()
            print("no of lists : " + str(len(ams_can.key_lists)))
            if str(len(ams_can.key_lists)) == "2":
                lib_display.displayClear()
                lib_display.displayString("Checked Keystrip".encode('utf-8'), 1)
            else:
                lib_display.displayClear()
                lib_display.displayString("Keystrip error".encode('utf-8'), 1)

        else:
            lib_display.displayClear()
            lib_display.displayString("Keypad is".encode('utf-8'), 1)
            lib_display.displayString("not working".encode('utf-8'), 2)
            break


if __name__ == "__main__":
    main()
