#! /usr/bin/python3
from __future__ import print_function
# import sys
# import threading
# import subprocess
# import os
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

KEY_DICT = {"2": 1, "5": 2, "8": 3, "3": 4, "6": 5, "9": 6, "4": 7, "7": 8, "10": 9, "108": 0, "103": "F1", "479": "F2"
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

        # Initialize BATTERY
        lib_battery = ctypes.CDLL('libBattery.so')
        lib_battery.getBatteryPercentage.argtypes = []
        lib_battery.bmsInit.argtypes = []
        lib_battery.getCardDetails.argtypes = []
        lib_battery.getCardDetails.restype = ctypes.c_ulonglong
        lib_battery.bmsInit()
        sleep(1)

        # Set TIMEZONE
        tz_IN = pytz.timezone('Asia/Kolkata')
        current_datetime = datetime.now(tz_IN).strftime('%d-%m-%Y %H:%M')

        option = 0
        lib_display.displayClear()
        lib_display.displayString("AMS Board Test".encode('utf-8'), 1)
        lib_display.displayString("Select Test No:".encode('utf-8'), 1)
        print("AMS BOARD Test App Version 1.0")
        print("------------------------------")
        print("Please select an test option:")
        print("1. Display + Solenoid Lock")
        print("2. Keypad + Display")
        # print("3. Solenoid Lock")
        # print("4. Card reader")

        option = input()

        # key = lib_keypad.keypadHandler(FD_KEYPAD)
        key_str = str(option)
        # print(key_str)
        if key_str == "1":
            current_datetime = datetime.now(tz_IN).strftime('%d-%m-%Y %H:%M:%S')
            loop_counter = 0
            print(current_datetime + "\tStarting Display + Solenoid Test ")
            print(current_datetime + "\tSolenoid shall be ON for 5 sec then OFF for 10 sec and loop continues")
            print("")
            # lib_display.displayClear()
            # sleep(2)
            ams_can = AMS_CAN()
            sleep(1)

            ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 1)
            lib_KeyboxLock = ctypes.CDLL("libKeyboxLock.so")
            lib_KeyboxLock.getDoorSensorStatus1.argtypes = []

            while loop_counter < 500:
                lib_display.displayClear()
                lib_display.displayString("Lock+DisplayTest".encode('utf-8'), 1)
                lib_display.displayString(("Loop No => " + str(loop_counter) + "L ").encode('utf-8'), 2)

                current_datetime = datetime.now(tz_IN).strftime('%d-%m-%Y %H:%M:%S')
                print(current_datetime + "\tSetting Solenoid to LOCKED state for 5 seconds...")
                ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 0)
                sleep(5)

                current_datetime = datetime.now(tz_IN).strftime('%d-%m-%Y %H:%M:%S')
                print(current_datetime + "\tSetting Solenoid to UN-LOCKED state for 10 seconds...")
                lib_display.displayString(("Loop No => " + str(loop_counter) + "U ").encode('utf-8'), 2)
                ams_can.lib_door_lock.setKeyBoxLock(ams_can.Lock_FD, 1, 1, 1)
                sleep(10)
                loop_counter += 1

        elif key_str == "2":
            current_datetime = datetime.now(tz_IN).strftime('%d-%m-%Y %H:%M:%S')
            loop_counter = 0
            print(current_datetime + "\tStarting Display + keypad Test ")
            print("Display Test: Starting display & keypad testing script")
            lib_display.displayClear()
            key_press_count = 0

            while True:
                print(current_datetime + "\tDisplay Test: Press any key on keypad...F1 to exit")
                lib_display.displayString(("Press a key " + str(key_press_count)).encode('utf-8'), 1)
                key_pressed = lib_keypad.keypadHandler(FD_KEYPAD)
                key_press_count += 1
                key_pressed_str = str(KEY_DICT[str(key_pressed)])

                # lib_display.displayClear()
                if key_pressed_str == 'F1':
                    break
                lib_display.displayClear()
                print(current_datetime + "\tKey pressed" + str(key_pressed_str))
                lib_display.displayString(("Press a key " + str(key_press_count)).encode('utf-8'), 1)
                lib_display.displayString(("Key pressed " + key_pressed_str).encode('utf-8'), 2)
                sleep(0.5)
        else:
            print("Invalid input...exiting program")
            break

if __name__ == "__main__":
    main()
