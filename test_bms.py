import serial
import time


def main():
    z1baudrate = 9600
    z1port = '/dev/ttymxc2'  # set the correct port before run it

    z1serial = serial.Serial(port = z1port, baudrate=9600, bytesize=8, timeout=100, stopbits=serial.STOPBITS_ONE)

    print("Serial Port OPEN status: " + str(z1serial.is_open))  # True for opened

    if z1serial.is_open:
        while True:
            size = z1serial.inWaiting()
            print("Reading...SIZE = " + str(size))
            if size:
                data = z1serial.read(size)
                if size >= 17:
                    print("Data received: " + str(data.hex()))
                    print("Error Code   :" + str(int(data[1:2].hex(), 16)))
                    print("VDC          :" + str(int(data[2:3].hex(), 16)))
                    print("Battery%     :" + str(int(data[3:4].hex(), 16)) + "%")
                    print("CardNo     :" + str(int(data[5:13].hex(), 16)))
            time.sleep(1.5)
    else:
        print("Serial Port not open!!")
        z1serial.close()

# Press the green button in the gutter to run the script.
if __name__ == '__main__':
    main()
