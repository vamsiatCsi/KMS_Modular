import sys
import os

netmask = sys.argv[2]
cidr = sum(bin(int(x)).count("1") for x in netmask.split("."))
f = open("/home/ams-core/wired.network", "w")
f.write("[Match]\n")
f.write("Name=eth0\n")
f.write("[Network]\n")

f.write("Address=" + str(sys.argv[1]) + "/" + str(cidr))
f.write("\nGateway=" + sys.argv[3])
f.write("\nDNS = 8.8.8.8")
f.close()

os.system("chmod +x wired.network")
os.system("scp /home/ams-core/wired.network /lib/systemd/network/")
os.system("scp /home/ams-core/wired.network /etc/systemd/network/")
os.system("mv /etc/systemd/network/wired.network /etc/systemd/network/eth0.network")
os.system("reboot")