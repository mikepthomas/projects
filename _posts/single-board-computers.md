---
title: Single Board Computers
heading: Single Board Computers and Microcontrollers
date: 2023-06-26
lastmod: 2026-12-19T11:41:47.074Z
author: Mike Thomas
description: This page lists all of the single board computers I own and is mainly for me to keep track of what I have and what I am currently using it for.
preview: /assets/blog/single-board-computers/single-board-computers-hero.jpg
slug: /projects/single-board-computers
related:
  - /projects/eurorack-modular-synth
  - /projects/macro-pi
  - /projects/solar-wifi-weather-station
draft: false
tags:
  - Computers
  - BigTreeTech
  - Raspberry Pi
categories:
  - Electronics
keywords:
  - Arduino
  - Computers
  - Raspberry Pi
---

# Table of contents

# Intro

This page was created mainly for me to keep track of all of the 3D printer control boards, Microcontrolers and Single Board Computers that I own, where I am using them, and what I am currently using them for.

# Arduino

![An Arduino Tracked Robot](/assets/blog/single-board-computers/arduino-robot.jpg)

## Branded

| Item                                                                              | Case          | Flashed with | Notes                                                                                     |
| --------------------------------------------------------------------------------- | ------------- | ------------ | ----------------------------------------------------------------------------------------- |
| [Arduino Duemilanove](https://docs.arduino.cc/retired/boards/arduino-duemilanove) | Tracked Robot | Blink Sketch | With [Arduino XBee Shield](https://docs.arduino.cc/retired/shields/arduino-xbee-shield)   |
| Arduino Uno                                                                       | Clear Case    | [ArduinoISP] |
| Arduino Uno R2                                                                    | Clear Case    | [ArduinoISP] |
| [Arduino Uno R3](https://docs.arduino.cc/hardware/uno-rev3)                       | Robot Arm     | [Servo Test] | Boxed with [DFRobot I/O Expansion Shield V7.0](https://www.dfrobot.com/product-1009.html) |
| [Arduino Uno R3](https://docs.arduino.cc/hardware/uno-rev3)                       | Robot Arm     | [Servo Test] | Boxed with [DFRobot I/O Expansion Shield V7.0](https://www.dfrobot.com/product-1009.html) |

## Generic

| Item                    | Case                                                                | Flashed with                                              | Notes                                                               |
| ----------------------- | ------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------- |
| Arduino Mega 2560       |                                                                     | [Klipper Firmware](printer-klipper-firmware#arduino-mega) | With [RAMPS 1.6](https://reprap.org/wiki/RAMPS_1.6) + DRV8825 x 5   |
| Arduino Nano (USB C)    | Robot Arm                                                           | [Servo Test]                                              | With Nano Expansion Board (Blue)                                    |
| Arduino Nano (USB C)    | Robot Arm                                                           | [Servo Test]                                              | With Nano Expansion Board (Red)                                     |
| Arduino Nano (USB C)    |                                                                     | Blink Sketch                                              | Sealed in original packaging                                        |
| Arduino Nano (USB C)    |                                                                     | Blink Sketch                                              | Sealed in original packaging                                        |
| Arduino Nano (Mini USB) |                                                                     | Blink Sketch                                              | Sealed in original packaging                                        |
| Arduino Nano (Mini USB) |                                                                     | Blink Sketch                                              | Sealed in original packaging                                        |
| Arduino Nano (Mini USB) |                                                                     | Blink Sketch                                              | Sealed in original packaging                                        |
| Arduino Nano (Mini USB) | [My Modular Journey Tuna](https://github.com/MyModularJourney/Tuna) | [Tune-O-Matic](https://github.com/josbouten/Tune-O-Matic) |
| Arduino Uno             | Breadboard Case                                                     | [Klipper Firmware](printer-klipper-firmware#arduino-uno)  | With [Arduino CNC Shield](https://all3dp.com/2/arduino-cnc-shield/) |

# Attiny85

## Branded

| Item                                                   | Case | Flashed with | Notes                                                                                                       |
| ------------------------------------------------------ | ---- | ------------ | ----------------------------------------------------------------------------------------------------------- |
| Digistump Digispark Kickstarter Special Edition (rev2) |      |              | With [DigiShield 2x Breakout, 2x Proto, SMT PCBs & RGB, I2C Expander, LCD Breakout Kits][Digispark Shields] |
| Digistump Digispark Kickstarter Special Edition (rev2) |      |              | With [DigiShield 2x Breakout, 2x Proto, SMT PCBs & RGB, Infrared, Motor Driver Kits][Digispark Shields]     |
| Digistump Digispark Kickstarter Special Edition (rev2) |      |              | With [DigiShield 2x Breakout, 2x Proto, SMT PCBs & RGB, Infrared, Motor Driver Kits][Digispark Shields]     |

[Digispark Shields]: https://www.kickstarter.com/projects/digistump/digispark-the-tiny-arduino-enabled-usb-dev-board/posts/289122

## Generic

| Item             | Case                                                            | Flashed with                                                                                                                          | Notes                                        |
| ---------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Attiny85         | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85) | [Wifi-Arduino-85-Switch-Attiny85](https://github.com/mikepthomas/Wifi-Arduino-85/tree/master/Arduino%20Code)                          | armtronix-relay-1                            |
| Attiny85         | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85) | [Wifi-Arduino-85-Switch-Attiny85](https://github.com/mikepthomas/Wifi-Arduino-85/tree/master/Arduino%20Code)                          | armtronix-relay-2                            |
| Attiny85         | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85) | [Wifi-Arduino-85-Switch-Attiny85](https://github.com/mikepthomas/Wifi-Arduino-85/tree/master/Arduino%20Code)                          | armtronix-relay-3                            |
| Attiny85         | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85) | [Wifi-Arduino-85-Switch-Attiny85](https://github.com/mikepthomas/Wifi-Arduino-85/tree/master/Arduino%20Code)                          | armtronix-relay-4                            |
| Attiny85         | Digispark Micro Development Board                               | [Wifi-Arduino-85-Switch-Attiny85](https://github.com/mikepthomas/Wifi-Arduino-85/tree/master/Arduino%20Code)                          |
| Digispark (rev3) |                                                                 | [Start (Blink)](https://github.com/digistump/DigistumpArduino/blob/master/digistump-avr/libraries/Digispark_Examples/Start/Start.ino) | With [DigiShield SMT PCB][Digispark Shields] |

# BBC

![BBC micro:bit](/assets/blog/single-board-computers/bbc-micro-bit.jpg)

The micro:bit is an inexpensive board designed to teach children how to code.

| Item                                                    | Case                                                                                                                                         | Flashed with | Notes                                                                                                                              |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| [BBC micro:bit V1](https://archive.microbit.org/guide/) | [Kitronic Inventor's Kit](https://kitronik.co.uk/collections/accessories-for-the-bbc-micro-bit/products/inventors-kit-for-the-bbc-micro-bit) |              | With [Digital Logic Pack](https://kitronik.co.uk/products/5653-digital-logic-pack-for-kitronik-inventors-kit-for-the-bbc-microbit) |

# BigTreeTech

![BigTreeTech Pi with Rubber Duck](/assets/blog/single-board-computers/bigtreetech-pi.jpg)

BigTreeTech make mainboards to control 3D printers. :duck:

## Mainboards

| Item                                                                                                                                                  | Case                           | Storage               | Flashed with       | Notes                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | --------------------- | ------------------ | ---------------------------------------------------------------------- |
| [BigTreeTech Octopus V1.1](https://biqu.equipment/products/bigtreetech-octopus-v1-1)                                                                  |                                |                       |                    | 3D printer Mainboard based on F446                                     |
| [BigTreeTech SKR V1.4](https://global.bttwiki.com/SKR%20V1.4.html)                                                                                    |                                |                       |                    | 3D printer Mainboard based on LPC1768                                  |
| [BigTreeTech SKR V1.4 Turbo](https://biqu.equipment/products/bigtreetech-skr-v1-4-skr-v1-4-turbo-control-board)                                       | [Anet A8](printer)             | 8GB MicroSD (Sandisk) | [Marlin Firmware]  | 3D printer Mainboard based on LPC1769                                  |
| [BigTreeTech SKR V1.4 Turbo](https://biqu.equipment/products/bigtreetech-skr-v1-4-skr-v1-4-turbo-control-board)                                       | [Voron 1.8](printer-voron-1.8) |                       | [Klipper Firmware] | 3D printer Mainboard based on LPC1769                                  |
| [BigTreeTech SKR Mini E3 V2.0](https://biqu.equipment/products/bigtreetech-skr-mini-e3-v2-0-32-bit-control-board-integrated-tmc2209-uart-for-ender-4) |                                |                       | [Klipper Firmware] | With [Screen Adapter](voron-hardware#skr-mini-e3-v1220-screen-adaptor) |
| [BigTreeTech SKR Pico](https://global.bttwiki.com/SKR%20Pico.html)                                                                                    | [Voron 0.2](printer-voron-0.2) |                       | [Klipper Firmware] | 3D printer Mainboard based on RP2040                                   |
| [BigTreeTech SKR Pico](https://global.bttwiki.com/SKR%20Pico.html)                                                                                    |                                |                       | [Klipper Firmware] | 3D printer Mainboard based on RP2040                                   |

## Canbus Boards

| Item                                                                                       | Case                                                                                      | Storage | Flashed with                                                                                                    | Notes                                                            |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [BigTreeTech EBB36 CAN V1.0](https://global.bttwiki.com/EBB%2036%20CAN.html)               |                                                                                           |         | [Klipper Firmware]                                                                                              |
| [BigTreeTech EBB42 CAN V1.1](https://global.bttwiki.com/EBB%2042%20CAN.html)               | [Polyformer](printer-polyformer)                                                          |         | [Alexware](<https://github.com/Reiten966/Polyformer/tree/main/Electronics/EBB42%20%2B%20Alexware%20(PF%20Kit)>) |
| [BigTreeTech EBB SB2240 CAN V1.1](https://global.bttwiki.com/EBB%202240%202209%20CAN.html) | [Voron 1.8](printer-voron-1.8)                                                            |         | [Klipper Firmware]                                                                                              |
| [BigTreeTech MMB CAN V1.0](https://global.bttwiki.com/MMB%20CAN%20V1.0.html)               | [Enraged Rabbit Cotton Tail](enraged-rabbit-carrot-feeder-2.0#enraged-rabbit-cotton-tail) |         | [Klipper Firmware]                                                                                              | With 4 [EZ2209](https://bttwiki.com/EZ2209.html)s                |
| [BigTreeTech U2C V1.1](https://docs.meteyou.wtf/btt-u2c-v1.x/)                             |                                                                                           |         | [CandleLight Firmware](https://github.com/candle-usb/candleLight_fw)                                            | CANBUS adapter to communicate with CAN Enabled 3D printer boards |
| [BigTreeTech U2C V2.1](https://docs.meteyou.wtf/btt-u2c-v2.x/)                             |                                                                                           |         | [BTT CandleLight Firmware](https://github.com/bigtreetech/candleLight_fw/tree/stm32g0_support)                  | CANBUS adapter to communicate with CAN Enabled 3D printer boards |

## Auxillary Boards

| Item                                                                           | Case                           | Storage | Flashed with                                                                       | Notes                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------ | ------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [BigTreeTech Knomi V1.0](https://global.bttwiki.com/KNOMI.html)                | [Voron 2.4](printer-voron-2.4) |         | [Knomi Firmware](https://github.com/bigtreetech/KNOMI/tree/master/KNOMI1/Firmware) |
| [BigTreeTech Pi V1.2](https://biqu.equipment/products/bigtreetech-btt-pi-v1-2) |                                |         | [CB1](https://github.com/bigtreetech/CB1)                                          | With [U2C v1.0 CAN Adapter Module](https://docs.meteyou.wtf/btt-pi-u2c/) |

# Espressif

![A Relay board with a ATtiny85 and an ESP-01](/assets/blog/single-board-computers/wifi-arduino-85.jpg)

## Branded

| Item                                                                                    | Case                                                                                                        | Flashed with                                                                                                       | Hostname          | Notes                                                               |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------- |
| [Ai-Thinker ESP-01](https://docs.ai-thinker.com/en/esp8266)                             | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85)                                             | [Wifi Arduino 85 ESPHome](https://github.com/mikepthomas/Wifi-Arduino-85/blob/master/ESPHome/wifi-arduino-85.yaml) | armtronix-relay-1 | Original Ai-Thinker AT Firmware 0.9.5                               |
| [Ai-Thinker ESP-01](https://docs.ai-thinker.com/en/esp8266)                             | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85)                                             | [Wifi Arduino 85 ESPHome](https://github.com/mikepthomas/Wifi-Arduino-85/blob/master/ESPHome/wifi-arduino-85.yaml) | armtronix-relay-2 | Original Ai-Thinker AT Firmware 0.9.5                               |
| [Ai-Thinker ESP-01](https://docs.ai-thinker.com/en/esp8266)                             | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85)                                             | [Wifi Arduino 85 ESPHome](https://github.com/mikepthomas/Wifi-Arduino-85/blob/master/ESPHome/wifi-arduino-85.yaml) | armtronix-relay-3 | Original Ai-Thinker AT Firmware 0.9.5                               |
| [Ai-Thinker ESP-01](https://docs.ai-thinker.com/en/esp8266)                             | [Wifi Arduino 85](https://github.com/armtronix/Wifi-Arduino-85)                                             | [Wifi Arduino 85 ESPHome](https://github.com/mikepthomas/Wifi-Arduino-85/blob/master/ESPHome/wifi-arduino-85.yaml) | armtronix-relay-4 | Original Ai-Thinker AT Firmware 0.9.5                               |
| BigTreeTech ESP-01s                                                                     | BigTreeTech SKR V1.4                                                                                        | [ESPHome]                                                                                                          | anet-a8           |
| BigTreeTech ESP-01s                                                                     | BigTreeTech SKR V1.4 Turbo                                                                                  | [ESP3D](https://github.com/luc-github/ESP3D)                                                                       |                   |
| [BigTreeTech ESP8266](https://biqu.equipment/products/bigtreetech-esp8266)              | BigTreeTech Octopus V1.1                                                                                    |                                                                                                                    |                   |
| [Cytron ESP-01s](https://www.cytron.io/p-esp-01-wifi-serial-transceiver-module-esp8266) | [Maker Pi Pico](https://www.cytron.io/p-maker-pi-pico-simplifying-raspberry-pi-pico-for-beginners-and-kits) | [Cytron ESP-01S AT Firmware](https://github.com/CytronTechnologies/esp-at-binaries)                                |                   |
| [M5 Stamp-S3](https://docs.m5stack.com/en/core/stamps3)                                 | [M5Stack Cardputer](https://docs.m5stack.com/en/core/Cardputer)                                             |                                                                                                                    |                   |
| [M5 Stamp-S3A](https://docs.m5stack.com/en/core/Stamp-S3A)                              | [M5Stack Cardputer-Adv](https://docs.m5stack.com/en/core/Cardputer-Adv)                                     | [Meshtastic](https://docs.m5stack.com/en/guide/lora/meshtastic/cardputer_mesh_kit#flashing-firmware)               |                   | With [Cap LoRa-1262](https://docs.m5stack.com/en/cap/Cap_LoRa-1262) |
| [Wemos D1 Mini Pro](https://www.wemos.cc/en/latest/d1/d1_mini_pro.html)                 | [Solar Wifi Weather Station](solar-wifi-weather-station)                                                    | [ESPHome]                                                                                                          | weather-station-1 | [Assembled, currently testing](solar-wifi-weather-station#assembly) |
| [Wemos D1 Mini Pro](https://www.wemos.cc/en/latest/d1/d1_mini_pro.html)                 | [Solar Wifi Weather Station](solar-wifi-weather-station)                                                    | [ESPHome]                                                                                                          | weather-station-2 |
| [Wemos D1 Mini Pro](https://www.wemos.cc/en/latest/d1/d1_mini_pro.html)                 | [Solar Wifi Weather Station](solar-wifi-weather-station)                                                    | [ESPHome]                                                                                                          | weather-station-3 |

## Generic

| Item                | Case                  | Flashed with                     | Hostname | Notes |
| ------------------- | --------------------- | -------------------------------- | -------- | ----- |
| ESP-01s             | ESP-01 Adapter        | [ESPHome]                        |          |
| ESP-01s             | DHT22 Module          | [ESPHome]                        | dht22    |
| ESP-01s             | DS18B20 Module        | [ESPHome]                        | ds18b20  |
| ESP-01s             | Relay Module          | [ESPHome]                        | relay    |
| ESP-01s             | RGB LED Module        | [WLED](https://install.wled.me/) |          |
| ESP-32 Cam          | ESP32 CAM MB          | [ESPHome]                        | camera   |
| ESP-32 Dev Kit C V4 | ESP32 Expansion Board | [ESP-SDR]                        |          |

# Fysetc

![A small 3D Printer mainboard with some big stepper drivers ](/assets/blog/single-board-computers/party-in-the-back.jpg)

| Item                                               | Case                           | Flashed with       | Notes                                                                   |
| -------------------------------------------------- | ------------------------------ | ------------------ | ----------------------------------------------------------------------- |
| [PITB v1.0](https://github.com/FYSETC/FYSETC-PITB) | [Voron 1.8](printer-voron-1.8) | [Klipper Firmware] | 3D printer Expansion board based on RP2040 with 2 large TMC5160 Drivers |
| [PITB v1.0](https://github.com/FYSETC/FYSETC-PITB) | [Voron 2.4](printer-voron-2.4) | [Klipper Firmware] | 3D printer Expansion board based on RP2040 with 2 large TMC5160 Drivers |

# Hardkernel

| Item                                                        | Case                                                                                            | Storage               | OS                                                            | Hostname   | Notes                                                                                                                                                                |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Odroid C2](https://wiki.odroid.com/odroid-c2/odroid-c2)    |                                                                                                 |                       |                                                               |            | With [Odroid UPS3](https://wiki.odroid.com/accessory/power_supply_battery/odroid-ups3) + [Odroid USB Wifi adapter](https://www.hardkernel.com/shop/wifi-module-5bk/) |
| [Odroid Go](https://wiki.odroid.com/odroid_go/odroid_go)    | [Odroid Go QWERTY](https://wiki.odroid.com/odroid_go/qwerty)                                    | 4GB MicroSD (Sandisk) | [Go-Play](https://wiki.odroid.com/odroid_go/emulator/go_play) |            | Boxed                                                                                                                                                                |
| [Odroid XU4](https://wiki.odroid.com/odroid-xu4/odroid-xu4) | [CloudShell 2](https://wiki.odroid.com/accessory/add-on_boards/xu4_cloudshell2/xu4_cloudshell2) | 32GB eMMC             | Ubuntu 22.04                                                  | cloudshell | With 2 x 3TB Hard Drives in RAID 1                                                                                                                                   |

# LDO Motors

| Item                                                                    | Case                           | Flashed with       | Notes |
| ----------------------------------------------------------------------- | ------------------------------ | ------------------ | ----- |
| [Nitehawk v2.0](https://docs.ldomotors.com/en/Toolboard/nitehawk-sb-v2) | [Voron 2.4](printer-voron-2.4) | [Klipper Firmware] |
| [Picobilical](https://docs.ldomotors.com/en/voron/voron01/Picobilical)  | [Voron 0.2](printer-voron-0.2) | [Klipper Firmware] |

# Mellow

![3D Printer mainboards made by Mellow](/assets/blog/single-board-computers/mellow-boards.jpg)

Mellow make mainboards to control 3D printers.

| Item                                                            | Case                           | Storage               | Flashed with                                    | Notes                                     |
| --------------------------------------------------------------- | ------------------------------ | --------------------- | ----------------------------------------------- | ----------------------------------------- |
| [Fly RRF E3](https://github.com/Mellow-3D/FLY-RRF-E3)           | [Rook 2020](printer-rook)      | 8GB MicroSD (Generic) | [RepRapFirmware](https://teamgloomy.github.io/) | With 4 Mellow Fly TMC2225 stepper drivers |
| [Fly Super 8 v1.0](https://mellow-3d.github.io/fly_super8.html) |                                |                       | [Klipper Firmware]                              | With 6 Mellow Fly TMC2130 stepper drivers |
| [Fly Super 8 v1.3](https://mellow-3d.github.io/fly_super8.html) | [Voron 2.4](printer-voron-2.4) | 8GB MicroSD (Generic) | [Klipper Firmware]                              | With 6 Mellow Fly TMC2130 stepper drivers |

# Next Thing Co

![$9 Bag of Chip](/assets/blog/single-board-computers/chip.jpg)

Dubbed as "The World's First Nine Dollar Computer" I purchased a CHIP in about November 2016 as a toy to play about with however I hardly used it and eventually the company Next Thing Co. entered insolvency it quickly became unsupported.

However mine still works albeit on a very old operating system version.

| Item                                               | Case          | Flashed with                                              | Notes                |
| -------------------------------------------------- | ------------- | --------------------------------------------------------- | -------------------- |
| [CHIP](https://docs.getchip.cc/chip#chip-hardware) | C.H.I.P. Case | [The CHIP Operating System](https://docs.getchip.cc/chip) | With Composite Cable |

# Raspberry Pi

![OCR Education Kit for Raspberry Pi](/assets/blog/single-board-computers/raspberry-pi-1.jpg)

## Raspberry Pi 1

### Raspberry Pi A rev 2.0

| Item                   | Revision | RAM   | Case | Storage | OS  | Hostname | Notes                                |
| ---------------------- | -------- | ----- | ---- | ------- | --- | -------- | ------------------------------------ |
| Raspberry Pi A rev 2.0 | 0008     | 256MB |      |         |     |          | With [Adafruit Prototyping Pi Plate] |

#### Pinout

```
Description        : Raspberry Pi A rev 2.0
Revision           : 0008
SoC                : BCM2835
RAM                : 256MB
Storage            : SD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

+------------------| |--| |------+
| ooooooooooooo P1 |C|o |A|      |
| 1oooooooooooo    +-+oo+-+      |
|    1ooo             oo         |
| P5 oooo       +---+ oo        +====
|   |D          |SoC| oo        | USB
|   |S Pi Model +---+ oo        +====
|   |I A  V2.0        oo P3      |
|   |0             P2 11         |
|                        C|      |
|            o           S|      |
=pwr      P6 1   |HDMI|  I|      |
+----------------|    |--0|------+

P1:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7

P2:
GPU JTAG (1)
GPU JTAG (2)
GPU JTAG (3)
GPU JTAG (4)
GPU JTAG (5)
GPU JTAG (6)
GPU JTAG (7)
GPU JTAG (8)

P3:
LAN JTAG (1)
LAN JTAG (2)
LAN JTAG (3)
LAN JTAG (4)
LAN JTAG (5)
LAN JTAG (6)
LAN JTAG (7)

P5:
    5V (1) (2) 3V3
GPIO28 (3) (4) GPIO29
GPIO30 (5) (6) GPIO31
   GND (7) (8) GND

P6:
RUN (1)
GND (2)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi B rev 1.0

![My Original Raspberry Pi 1](/assets/blog/single-board-computers/original-raspberry-pi-1.jpg)

This is my original Raspberry Pi in an Adafruit acrylic case. I soldered the LCD display myself!

| Item                   | Revision | RAM   | Case                        | Storage             | OS                                             | Hostname | Notes                            |
| ---------------------- | -------- | ----- | --------------------------- | ------------------- | ---------------------------------------------- | -------- | -------------------------------- |
| Raspberry Pi B rev 1.0 | 0002     | 256MB | [Adafruit Pi Box]           | 8GB SD Card (TDK)   | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster | original | With [Adafruit RGB Negative LCD] |
| Raspberry Pi B rev 1.0 | 0002     | 256MB | Piface Digital Acrylic Case |                     |                                                |          | With [PiFace Digital]            |
| Raspberry Pi B rev 1.0 | 0002     | 256MB | Raspberry Pi Case (White)   | Shared with `node1` |                                                |          | With [Pimoroni PiGlow]           |

#### Pinout

```
Description        : Raspberry Pi B rev 1.0
Revision           : 0002
SoC                : BCM2835
RAM                : 256MB
Storage            : SD
USB ports          : 2 (of which 0 USB3)
Ethernet ports     : 1 (100Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

+------------------| |--| |------+
| ooooooooooooo P1 |C|o |A|      |
| 1oooooooooooo    +-+oo+-+      |
|                     oo         |
|               +---+ oo        +====
|   |D          |SoC| oo        | USB
|   |S Pi Model +---+ oo        +====
|   |I B  V1.0        oo P3      |
|   |0             P2 11    +======
|                        C| |   Net
|                        S| +======
=pwr             |HDMI|  I|      |
+----------------|    |--0|------+

P1:
   3V3  (1) (2)  5V
 GPIO0  (3) (4)  5V
 GPIO1  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO21 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7

P2:
GPU JTAG (1)
GPU JTAG (2)
GPU JTAG (3)
GPU JTAG (4)
GPU JTAG (5)
GPU JTAG (6)
GPU JTAG (7)
GPU JTAG (8)

P3:
LAN JTAG (1)
LAN JTAG (2)
LAN JTAG (3)
LAN JTAG (4)
LAN JTAG (5)
LAN JTAG (6)
LAN JTAG (7)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi B rev 2.0

| Item                   | Revision | RAM   | Case                      | Storage             | OS  | Hostname | Notes                  |
| ---------------------- | -------- | ----- | ------------------------- | ------------------- | --- | -------- | ---------------------- |
| Raspberry Pi B rev 2.0 | 000e     | 512MB | Raspberry Pi Case (Clear) | Shared with `node2` |     |          | With [Pimoroni PiGlow] |
| Raspberry Pi B rev 2.0 | 000e     | 512MB | Raspberry Pi Case (Clear) | Shared with `node3` |     |          | With [Pimoroni PiGlow] |
| Raspberry Pi B rev 2.0 | 000f     | 512MB | Raspberry Pi Case (Clear) | Shared with `node4` |     |          | With [Pimoroni PiGlow] |
| Raspberry Pi B rev 2.0 | 000f     | 512MB | Raspberry Pi Case (Clear) | Shared with `node5` |     |          | With [Pimoroni PiGlow] |
| Raspberry Pi B rev 2.0 | 000f     | 512MB |                           |                     |     |          | Broken SD Slot         |

#### Pinout

```
Description        : Raspberry Pi B rev 2.0
Revision           : 000e
SoC                : BCM2835
RAM                : 512MB
Storage            : SD
USB ports          : 2 (of which 0 USB3)
Ethernet ports     : 1 (100Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

+------------------| |--| |------+
| ooooooooooooo P1 |C|o |A|      |
| 1oooooooooooo    +-+oo+-+      |
|    1ooo             oo         |
| P5 oooo       +---+ oo        +====
|   |D          |SoC| oo        | USB
|   |S Pi Model +---+ oo        +====
|   |I B  V2.0        oo P3      |
|   |0             P2 11    +======
|                        C| |   Net
|            o           S| +======
=pwr      P6 1   |HDMI|  I|      |
+----------------|    |--0|------+

P1:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7

P2:
GPU JTAG (1)
GPU JTAG (2)
GPU JTAG (3)
GPU JTAG (4)
GPU JTAG (5)
GPU JTAG (6)
GPU JTAG (7)
GPU JTAG (8)

P3:
LAN JTAG (1)
LAN JTAG (2)
LAN JTAG (3)
LAN JTAG (4)
LAN JTAG (5)
LAN JTAG (6)
LAN JTAG (7)

P5:
    5V (1) (2) 3V3
GPIO28 (3) (4) GPIO29
GPIO30 (5) (6) GPIO31
   GND (7) (8) GND

P6:
RUN (1)
GND (2)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi A+ rev 1.1

| Item                    | Revision | RAM   | Case                             | Storage | OS  | Hostname | Notes                  |
| ----------------------- | -------- | ----- | -------------------------------- | ------- | --- | -------- | ---------------------- |
| Raspberry Pi A+ rev 1.1 | 0015     | 256MB | [ModMyPi VESA-Pi+ Model A+ Case] |         |     |          | With [Pimoroni PiGlow] |

#### Pinout

```
Description        : Raspberry Pi A+ rev 1.1
Revision           : 0015
SoC                : BCM2835
RAM                : 256MB
Storage            : MicroSD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------.
| oooooooooooooooooooo J8  |
| 1ooooooooooooooooooo     |
|                          |
|      Pi Model A+  V1.1   |
| |D      +---+         +====
| |S      |SoC|         | USB
| |I      +---+         +====
| |0               C|      |
|                  S|      |
|                  I| |A|  |
| pwr      |HDMI|  0| |u|  |
`-| |------|    |-----|x|--'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi B+ rev 1.2

| Item                    | Revision | RAM   | Case                                | Storage                     | OS                                               | Hostname | Notes                  |
| ----------------------- | -------- | ----- | ----------------------------------- | --------------------------- | ------------------------------------------------ | -------- | ---------------------- |
| Raspberry Pi B+ rev 1.2 | 0010     | 512MB | [CanaKit Raspberry Pi Case (Clear)] | 8GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Bullseye |          | With [Pimoroni PiGlow] |
| Raspberry Pi B+ rev 1.2 | 0013     | 512MB | [CanaKit Raspberry Pi Case (Clear)] | 8GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Bullseye |          | With [Pimoroni PiGlow] |

#### Pinout

```
Description        : Raspberry Pi B+ rev 1.2
Revision           : 0010
SoC                : BCM2835
RAM                : 512MB
Storage            : MicroSD
USB ports          : 4 (of which 0 USB3)
Ethernet ports     : 1 (100Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8     +====
| 1ooooooooooooooooooo        | USB
|                             +====
|      Pi Model B+  V1.2         |
| |D      +---+               +====
| |S      |SoC|               | USB
| |I      +---+               +====
| |0               C|            |
|                  S|       +======
|                  I| |A|   |   Net
| pwr      |HDMI|  0| |u|   +======
`-| |------|    |-----|x|--------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

## Raspberry Pi 2

### Raspberry Pi 2B rev 1.1

| Item                    | Revision | RAM | Case         | Power Supply                | Storage                      | OS                                             | Hostname | Notes |
| ----------------------- | -------- | --- | ------------ | --------------------------- | ---------------------------- | ---------------------------------------------- | -------- | ----- |
| Raspberry Pi 2B rev 1.1 | a01041   | 1GB | Cluster Case | [Anker PowerPort 6] (White) | 16GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster | node1    |
| Raspberry Pi 2B rev 1.1 | a01041   | 1GB | Cluster Case | [Anker PowerPort 6] (White) | 16GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster | node2    |
| Raspberry Pi 2B rev 1.1 | a01041   | 1GB | Cluster Case | [Anker PowerPort 6] (White) | 16GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster | node3    |
| Raspberry Pi 2B rev 1.1 | a01041   | 1GB | Cluster Case | [Anker PowerPort 6] (White) | 16GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster | node4    |
| Raspberry Pi 2B rev 1.1 | a01041   | 1GB | Cluster Case | [Anker PowerPort 6] (White) | 16GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster | node5    |

#### Pinout

```
Description        : Raspberry Pi 2B rev 1.1
Revision           : a01041
SoC                : BCM2836
RAM                : 1GB
Storage            : MicroSD
USB ports          : 4 (of which 0 USB3)
Ethernet ports     : 1 (100Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8     +====
| 1ooooooooooooooooooo        | USB
|                             +====
|      Pi Model 2B  V1.1         |
| |D      +---+               +====
| |S      |SoC|               | USB
| |I      +---+               +====
| |0               C|            |
|                  S|       +======
|                  I| |A|   |   Net
| pwr      |HDMI|  0| |u|   +======
`-| |------|    |-----|x|--------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 2B rev 1.2

| Item                    | Revision | RAM | Case                        | Power Supply                   | Storage                      | OS                                               | Hostname | Notes                                                                                                           |
| ----------------------- | -------- | --- | --------------------------- | ------------------------------ | ---------------------------- | ------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------- |
| Raspberry Pi 2B rev 1.2 | a02042   | 1GB | [Flirc Aluminium Pi 3 Case] | Clearain Micro USB with Switch | 16GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (Legacy, 32-bit) - Bullseye | piaware  | Boxed With [FlightAware Pro Stick Plus], ADS-B installed via [Docker](https://sdr-enthusiasts.gitbook.io/ads-b) |

#### Pinout

```
Description        : Raspberry Pi 2B rev 1.2
Revision           : a02042
SoC                : BCM2837
RAM                : 1GB
Storage            : MicroSD
USB ports          : 4 (of which 0 USB3)
Ethernet ports     : 1 (100Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8     +====
| 1ooooooooooooooooooo        | USB
|                             +====
|      Pi Model 2B  V1.2         |
| |D      +---+               +====
| |S      |SoC|               | USB
| |I      +---+               +====
| |0               C|            |
|                  S|       +======
|                  I| |A|   |   Net
| pwr      |HDMI|  0| |u|   +======
`-| |------|    |-----|x|--------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

## Raspberry Pi 3

### Raspberry Pi 3A+ rev 1.0

| Item                     | Revision | RAM   | Case                            | Power Supply | Storage | OS  | Hostname | Notes |
| ------------------------ | -------- | ----- | ------------------------------- | ------------ | ------- | --- | -------- | ----- |
| Raspberry Pi 3A+ rev 1.0 | 9020e0   | 512MB | [Official Raspberry Pi A+ Case] |              |         |     |          | Boxed |
| Raspberry Pi 3A+ rev 1.0 | 9020e0   | 512MB | [Official Raspberry Pi A+ Case] |              |         |     |          | Boxed |

#### Pinout

```
Description        : Raspberry Pi 3A+ rev 1.0
Revision           : 9020e0
SoC                : BCM2837
RAM                : 512MB
Storage            : MicroSD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------.
| oooooooooooooooooooo J8  |
| 1ooooooooooooooooooo  RUN|
|  Wi                    1o|
|  Fi  Pi Model 3A+ V1.0   |
| |D     ,---.          +====
| |S     |SoC|          | USB
| |I     `---'          +====
| |0               C|      |
|                  S|      |
|                  I| |A|  |
| pwr      |HDMI|  0| |u|  |
`-| |------|    |-----|x|--'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

RUN:
POWER ENABLE (1)
         RUN (2)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 3B rev 1.2

| Item                    | Revision | RAM | Case                                | Power Supply                               | Storage                      | OS                                                       | Hostname | Notes                                                              |
| ----------------------- | -------- | --- | ----------------------------------- | ------------------------------------------ | ---------------------------- | -------------------------------------------------------- | -------- | ------------------------------------------------------------------ |
| Raspberry Pi 3B rev 1.2 | a02082   | 1GB | [CanaKit Raspberry Pi Case (Black)] | iTrunk Raspberry Pi 3 Model B Power Supply | 32GB MicroSD (Sandisk Ultra) | Raspberry Pi OS with desktop (Legacy, 32-bit) - Bullseye | white    | Broken Wifi and Bluetooth                                          |
| Raspberry Pi 3B rev 1.2 | a02082   | 1GB | Waveshare Touch Screen Case         |                                            | 32GB MicroSD (Sandisk Ultra) |                                                          |          |
| Raspberry Pi 3B rev 1.2 | a02082   | 1GB | [Flirc Aluminium Pi 3 Case]         | Element 14 Universal Power Supply (White)  | 32GB MicroSD (Sandisk Ultra) |                                                          |          |
| Raspberry Pi 3B rev 1.2 | a02082   | 1GB | [Flirc Aluminium Pi 3 Case]         | Element 14 Universal Power Supply (White)  | 32GB MicroSD (Sandisk Ultra) |                                                          |          |
| Raspberry Pi 3B rev 1.2 | a22082   | 1GB | [Sense Hat Case]                    | Element 14 Universal Power Supply (Black)  | 32GB MicroSD (Sandisk Ultra) |                                                          |          | With [Sense Hat] V1                                                |
| Raspberry Pi 3B rev 1.2 | a22082   | 1GB | [Cluster Hat Case]                  |                                            |                              |                                                          |          | With [8086.net Cluster Hat] v2.5 and [8086.net CDC Serial Adapter] |

#### Pinout

```
Description        : Raspberry Pi 3B rev 1.2
Revision           : a02082
SoC                : BCM2837
RAM                : 1GB
Storage            : MicroSD
USB ports          : 4 (of which 0 USB3)
Ethernet ports     : 1 (100Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8     +====
| 1ooooooooooooooooooo        | USB
|                             +====
|      Pi Model 3B  V1.2         |
| |D      +---+               +====
| |S      |SoC|               | USB
| |I      +---+               +====
| |0               C|            |
|                  S|       +======
|                  I| |A|   |   Net
| pwr      |HDMI|  0| |u|   +======
`-| |------|    |-----|x|--------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 3B+ rev 1.3

| Item                     | Revision | RAM | Case                       | Power Supply                          | Storage                      | OS                                       | Hostname | Notes                                                                                  |
| ------------------------ | -------- | --- | -------------------------- | ------------------------------------- | ---------------------------- | ---------------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | Cluster Case               | [Anker PowerPort 5] (Black)           | 64GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (64-bit) - Bookworm | red      | With [Pimoroni Blinkt]                                                                 |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | Cluster Case               | [Anker PowerPort 5] (Black)           | 64GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (64-bit) - Bookworm | green    | With [Pimoroni Blinkt]                                                                 |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | Cluster Case               | [Anker PowerPort 5] (Black)           | 64GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (64-bit) - Bookworm | blue     | With [Pimoroni Blinkt]                                                                 |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | Cluster Case               | [Anker PowerPort 5] (Black)           | 64GB MicroSD (Sandisk Ultra) | Raspberry Pi OS Lite (64-bit) - Bookworm | black    | With [Pimoroni Blinkt]                                                                 |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | [Retroflag MegaPi Case M]  | Generic 5V 3A Micro USB AC/DC Adapter | 16GB MicroSD (Integral)      | [RetroPie]                               | megapi   | With [Classic USB Controller M](https://retroflag.com/Classic-USB-Controller-M.html)   |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | [Retroflag NESPi Case+]    | Generic 5V 3A Micro USB AC/DC Adapter | 16GB MicroSD (Integral)      | [RetroPie]                               | nespi    | With 2 Classic USB NES Controllers                                                     |
| Raspberry Pi 3B+ rev 1.3 | a020d3   | 1GB | [Retroflag SuperPi Case J] | Generic 5V 3A Micro USB AC/DC Adapter | 16GB MicroSD (Integral)      | [RetroPie]                               | superpi  | With 2 [Classic USB Controller J](https://retroflag.com/Classic-USB-Controller-J.html) |

#### Pinout

```
Description        : Raspberry Pi 3B+ rev 1.3
Revision           : a020d3
SoC                : BCM2837
RAM                : 1GB
Storage            : MicroSD
USB ports          : 4 (of which 0 USB3)
Ethernet ports     : 1 (300Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8 PoE +====
| 1ooooooooooooooooooo   12   | USB
|  Wi                    oo   +====
|  Fi  Pi Model 3B+ V1.3         |
| |D     ,---.           1o   +====
| |S     |SoC|            RUN | USB
| |I     `---'                +====
| |0               C|            |
|                  S|       +======
|                  I| |A|   |   Net
| pwr      |HDMI|  0| |u|   +======
`-| |------|    |-----|x|--------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

RUN:
POWER ENABLE (1)
         RUN (2)

POE:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

## Raspberry Pi 4

![My Raspberry Pi 400 setup on my desk](/assets/blog/single-board-computers/pi400.jpg)

### Raspberry Pi 400 rev 1.0

| Item                     | Revision | RAM | Case | Power Supply                                   | Storage                     | OS                                               | Hostname | Notes                                                            |
| ------------------------ | -------- | --- | ---- | ---------------------------------------------- | --------------------------- | ------------------------------------------------ | -------- | ---------------------------------------------------------------- |
| Raspberry Pi 400 rev 1.0 | c03130   | 4GB |      | [Official Raspberry Pi 4 Power Supply] (White) | 16GB MicroSD (Sandisk Edge) | Raspberry Pi OS Full (Legacy, 32-bit) - Bullseye | pi400    | Boxed Desktop Kit with [Monk Makes Air Quality for Raspberry Pi] |

#### Pinout

```
Description        : Raspberry Pi 400 rev 1.0
Revision           : c03130
SoC                : BCM2711
RAM                : 4GB
Storage            : MicroSD
USB ports          : 3 (of which 2 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 0
Display ports (DSI): 0

    ,------+----+----+----+----+---+--+--+--+--------------------+---.
  ,'       |Net |USB |USB |USB |pwr|hd|hd|sd|oooooooooooooooooooo|    `.
 /     ==  |    | 2  | 3  | 3  |   |m1|m0|  |1ooooooooooooooooooo|      \
,------------------------------------------------------------------------.
|  ___ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ o o o____  |
| |Esc|F111|F212|F3  |F4  |F5  |F6  |F7  |F8  |F9  |F10o|NumL|PtSq|DlIn| |
|  ___ ___ ____ ____ ____ ____ ____ ___ ____ ____ ____ ___ ____ _______  |
| |¬  |!  |"   |£   |$   |%   |^   |& 7|*  8|(  9|)  *|_  |+   |BkSpc  | |
| |` ||1  |2   |3   |4   |5   |6   |7  |8   |9   |0   |-  |=   |<--    | |
|  _____ ___ ____ ____ ____ ____ ____ ___ ____ ____ ____ ____ __ ______  |
| |Tab  |Q  |W   |E   |R   |T   |Y   |U 4|I  5|O  6|P  -|{   |} |Enter | |
| |->|  |   |    |    |    |    |    |   |    |    |    |[   |] |<-'   | |
|  ______ ____ ____ ____ ____ ____ ____ ___ ____ ____ ____ ____ __     | |
| |Caps  |A   |S   |D   |F   |G   |H   |J 1|K  2|L  3|:  +|@   |~ |    | |
| |Lock  |    |    |    |    |    |    |   |    |    |;   |'   |# |    | |
|  _____ ___ ___ ____ ____ ____ ____ ____ ___ ____ ____ ____ __________  |
| |Shift||  |Z  |X   |C   |V   |B   |N   |M 0|<   |>  .|?  /|Shift     | |
| |^    |\  |   |    |    |    |    |    |   |,   |.   |/   |^         | |
|  ____ ___ ____ ____ _______________________ ____ ____      _____       |
| |Ctrl|Fn | ** |Alt |                       |Alt |Ctrl|____|^PgUp|____  |
| |    |   | {} |    |                       |    |    |<Hom|vPgDn|>End| |
`------------------------------------------------------------------------'
                                                 Raspberry Pi 400 Rev 1.0

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 4B rev 1.1

| Item                    | Revision | RAM | Case          | Power Supply        | Storage                     | OS                    | Hostname | Notes                              |
| ----------------------- | -------- | --- | ------------- | ------------------- | --------------------------- | --------------------- | -------- | ---------------------------------- |
| Raspberry Pi 4B rev 1.1 | c03111   | 4GB | [pi-top\[4\]] | Pi-Top Power Supply | 16GB MicroSD (Sandisk Edge) | [pi-topOS - Bullseye] | pi-top   | Boxed with [pi-top Foundation Kit] |
| Raspberry Pi 4B rev 1.1 | c03111   | 4GB | [pi-top\[4\]] | Pi-Top Power Supply | 16GB MicroSD (Sandisk Edge) | [pi-topOS - Bullseye] | pi-top   | Boxed with [pi-top Foundation Kit] |

#### Pinout

```
Description        : Raspberry Pi 4B rev 1.1
Revision           : c03111
SoC                : BCM2711
RAM                : 4GB
Storage            : MicroSD
USB ports          : 4 (of which 2 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8   +======
| 1ooooooooooooooooooo  J14 |   Net
|  Wi                    12 +======
|  Fi  Pi Model 4B  V1.1 oo      |
| |D     ,---. +---+          +====
| |S     |SoC| |RAM|          |USB3
| |I     `---' +---+          +====
| |0                C|           |
| oo1 J2            S|        +====
|                   I| |A|    |USB2
| pwr   |hd|   |hd| 0| |u|    +====
`-| |---|m0|---|m1|----|x|-------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J2:
GLOBAL ENABLE (1)
          GND (2)
          RUN (3)

J14:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 4B rev 1.2

| Item                    | Revision | RAM | Case                      | Power Supply        | Storage                         | OS                                                                  | Hostname | Notes                                                                                                                                                                                                                                                                                      |
| ----------------------- | -------- | --- | ------------------------- | ------------------- | ------------------------------- | ------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Raspberry Pi 4B rev 1.2 | c03112   | 4GB | [pi-top\[4\] DIY Edition] | Pi-Top Power Supply | 32GB MicroSD (Samsung Evo Plus) | [pi-topOS - Bullseye](https://www.pi-top.com/resources/download-os) | pi-top   | Boxed with [Pi-Top Touch Display and Bluetooth Keyboard](https://shop.pi-top.com/products/touch-display-and-bluetooth-keyboard), [Pi-Top Expansion Plate](https://knowledgebase.pi-top.com/knowledge/expansion-plate) and [Pi-Top Robotics Kit](https://www.pi-top.com/start/robotics-kit) |

#### Pinout

```
Description        : Raspberry Pi 4B rev 1.2
Revision           : c03112
SoC                : BCM2711
RAM                : 4GB
Storage            : MicroSD
USB ports          : 4 (of which 2 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8   +======
| 1ooooooooooooooooooo  J14 |   Net
|  Wi                    12 +======
|  Fi  Pi Model 4B  V1.2 oo      |
| |D     ,---. +---+          +====
| |S     |SoC| |RAM|          |USB3
| |I     `---' +---+          +====
| |0                C|           |
| oo1 J2            S|        +====
|                   I| |A|    |USB2
| pwr   |hd|   |hd| 0| |u|    +====
`-| |---|m0|---|m1|----|x|-------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J2:
GLOBAL ENABLE (1)
          GND (2)
          RUN (3)

J14:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 4B rev 1.4

| Item                    | Revision | RAM | Case                                                                | Power Supply                                   | Storage                     | OS                                                     | Hostname | Notes                                                                    |
| ----------------------- | -------- | --- | ------------------------------------------------------------------- | ---------------------------------------------- | --------------------------- | ------------------------------------------------------ | -------- | ------------------------------------------------------------------------ |
| Raspberry Pi 4B rev 1.4 | c03114   | 4GB | [Official Raspberry Pi 4 Case] (Red) or [Flirc Aluminium Pi 4 Case] | [Official Raspberry Pi 4 Power Supply] (White) | 16GB MicroSD (Sandisk Edge) | Raspberry Pi OS Full (Legacy, 32-bit) - Bullseye       |          | Boxed Desktop Kit with [Official Raspberry Pi 4 Case Fan]                |
| Raspberry Pi 4B rev 1.4 | c03114   | 4GB | [Official Raspberry Pi 4 Case] (Red) or [Flirc Aluminium Pi 4 Case] | [Official Raspberry Pi 4 Power Supply] (White) | 16GB MicroSD (Sandisk Edge) | Raspberry Pi OS Full (Legacy, 32-bit) - Bullseye       |          | Boxed Desktop Kit with [Official Raspberry Pi 4 Case Fan]                |
| Raspberry Pi 4B rev 1.4 | d03114   | 8GB | [Tecmojo 1U Rack Mount SBC Shelf]                                   | [Official Raspberry Pi 4 Power Supply] (White) | 128GB MicroSD (Integral)    | [Raspberry Pi OS Lite (64-bit) - Bookworm ClusterCTRL] | cbridge  | Boxed with [8086.net Cluster Hat] v2.4 and [8086.net CDC Serial Adapter] |

#### Benchmarks

| Benchmark                                                    | Single-Core | Multi-Core |
| ------------------------------------------------------------ | ----------- | ---------- |
| [Geekbench 5](https://browser.geekbench.com/v5/cpu/22830454) | 268         | 729        |

#### Pinout

```
Description        : Raspberry Pi 4B rev 1.4
Revision           : c03114
SoC                : BCM2711
RAM                : 4GB
Storage            : MicroSD
USB ports          : 4 (of which 2 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8   +======
| 1ooooooooooooooooooo  J14 |   Net
|  Wi                    12 +======
|  Fi  Pi Model 4B  V1.4 oo      |
| |D     ,---. +---+          +====
| |S     |SoC| |RAM|          |USB3
| |I     `---' +---+          +====
| |0                C|           |
| oo1 J2            S|        +====
|                   I| |A|    |USB2
| pwr   |hd|   |hd| 0| |u|    +====
`-| |---|m0|---|m1|----|x|-------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J2:
GLOBAL ENABLE (1)
          GND (2)
          RUN (3)

J14:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi 4B rev 1.5

| Item                    | Revision | RAM | Case                                                  | Power Supply            | Storage                     | OS                                      | Hostname  | Notes                                                                                                                                                            |
| ----------------------- | -------- | --- | ----------------------------------------------------- | ----------------------- | --------------------------- | --------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Raspberry Pi 4B rev 1.5 | a03115   | 1GB | [Voron 2.4](printer-voron-2.4)                        | [Mean Well RS-25-5 PSU] | 64GB MicroSD (Integral)     | [MainsailOS]                            | voron2    | With [Geekworm P165-B](https://wiki.geekworm.com/P165) Heatsink and [HighPi Pro 5V PWM Fan](https://thepihut.com/products/highpi-pro-5v-fan-software-controlled) |
| Raspberry Pi 4B rev 1.5 | b03115   | 2GB | [Geekworm KVM-A3](https://wiki.geekworm.com/PiKVM-A3) |                         | 32GB MicroSD (Sandisk Edge) | [PiKVM v3](https://pikvm.org/download/) | pikvm     |
| Raspberry Pi 4B rev 1.5 | c03115   | 4GB | [Retroflag PiStation Case + LCD]                      |                         | 128GB MicroSD (Integral)    | [RetroPie]                              | pistation |

#### Pinout

```
Description        : Raspberry Pi 4B rev 1.5
Revision           : c03115
SoC                : BCM2711
RAM                : 4GB
Storage            : MicroSD
USB ports          : 4 (of which 2 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 1

,--------------------------------.
| oooooooooooooooooooo J8   +======
| 1ooooooooooooooooooo  J14 |   Net
|  Wi                    12 +======
|  Fi  Pi Model 4B  V1.5 oo      |
| |D     ,---. +---+          +====
| |S     |SoC| |RAM|          |USB3
| |I     `---' +---+          +====
| |0                C|           |
| oo1 J2            S|        +====
|                   I| |A|    |USB2
| pwr   |hd|   |hd| 0| |u|    +====
`-| |---|m0|---|m1|----|x|-------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J2:
GLOBAL ENABLE (1)
          GND (2)
          RUN (3)

J14:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

## Raspberry Pi 5

![The latest addition to my Raspberry Pi collection](/assets/blog/single-board-computers/raspberry-pi-5.jpg)

### Raspberry Pi 5B rev 1.0

| Item                    | Revision | RAM | Case                                   | Power Supply                                   | Storage                  | OS                                                           | Hostname    | Notes                                                                    |
| ----------------------- | -------- | --- | -------------------------------------- | ---------------------------------------------- | ------------------------ | ------------------------------------------------------------ | ----------- | ------------------------------------------------------------------------ |
| Raspberry Pi 5B rev 1.0 | c04170   | 4GB | [Retroflag Dream Case]                 | [Official Raspberry Pi 5 Power Supply] (White) | 256GB MicroSD (Integral) | [RetroPie]                                                   | dreampi     | Boxed (Unopened) with [Official Raspberry Pi Active Cooler]              |
| Raspberry Pi 5B rev 1.0 | d04170   | 8GB | [Official Raspberry Pi 5 Case] (Black) | [Official Raspberry Pi 5 Power Supply] (Black) | 256GB MicroSD (Integral) | Raspberry Pi OS Lite (64-bit), Manually Installed KDE Plasma | raspberrypi | Boxed with [Official Raspberry Pi Active Cooler], Black Keyboard & Mouse |

#### Benchmarks

| Benchmark                                                    | Single-Core | Multi-Core |
| ------------------------------------------------------------ | ----------- | ---------- |
| [Geekbench 5](https://browser.geekbench.com/v5/cpu/22830433) | 629         | 1706       |

#### Pinout

```
Description        : Raspberry Pi 5B rev 1.0
Revision           : c04170
SoC                : BCM2712
RAM                : 4GB
Storage            : MicroSD
USB ports          : 4 (of which 2 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 2
Display ports (DSI): 2

,--------------------------------.
| oooooooooooooooooooo J8   : +====
| 1ooooooooooooooooooo      : |USB2
|  Wi  Pi Model 5B  V1.0  fan +====
|  Fi     +---+      +---+       |
|         |RAM|      |RP1|    +====
||p       +---+      +---+    |USB3
||c      -------              +====
||i        SoC      |c|c J14     |
(        -------  J7|s|s 12 +======
|  J2 bat   uart   1|i|i oo |   Net
| pwr\..|hd|...|hd|o|1|0    +======
`-| |-1o|m0|---|m1|--------------'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J2:
RUN (1)
GND (2)

J7:
COMPOSITE (1)
      GND (2)

J14:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

## Raspberry Pi Compute Module

### Raspberry Pi CM rev 1.1

| Item                    | Revision | RAM   | Case                                                                                                          | Power Supply | Storage  | OS                                             | Hostname | Notes                                                       |
| ----------------------- | -------- | ----- | ------------------------------------------------------------------------------------------------------------- | ------------ | -------- | ---------------------------------------------- | -------- | ----------------------------------------------------------- |
| Raspberry Pi CM rev 1.1 | 0011     | 512MB | [Compute Module I/O Board V1.2](https://www.raspberrypi.com/documentation/computers/compute-module.html#cmio) |              | 4GB eMMC | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster |          | With CMIO-DISPLAY V1.1 Adapter and CMIO-CAMERA V1.1 Adapter |

#### Pinout

```
Description        : Raspberry Pi CM rev 1.1
Revision           : 0011
SoC                : BCM2835
RAM                : 512MB
Storage            : eMMC
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 2
Display ports (DSI): 2

+---------------------------------------+
| O  Raspberry Pi CM                  O |
 )   Version 1.1     +---+             (
|                    |SoC|              |
 )                   +---+             (
| O   _                               O |
|||||| ||||||||||||||||||||||||||||||||||

SODIMM:
           GND   (1) (2)   EMMC DISABLE N
         GPIO0   (3) (4)   NC
         GPIO1   (5) (6)   NC
           GND   (7) (8)   NC
         GPIO2   (9) (10)  NC
         GPIO3  (11) (12)  NC
           GND  (13) (14)  NC
         GPIO4  (15) (16)  NC
         GPIO5  (17) (18)  NC
           GND  (19) (20)  NC
         GPIO6  (21) (22)  NC
         GPIO7  (23) (24)  NC
           GND  (25) (26)  GND
         GPIO8  (27) (28)  GPIO28
         GPIO9  (29) (30)  GPIO29
           GND  (31) (32)  GND
        GPIO10  (33) (34)  GPIO30
        GPIO11  (35) (36)  GPIO31
           GND  (37) (38)  GND
 GPIO0-27 VREF  (39) (40)  GPIO0-27 VREF
GPIO28-45 VREF  (41) (42)  GPIO28-45 VREF
           GND  (43) (44)  GND
        GPIO12  (45) (46)  GPIO32
        GPIO13  (47) (48)  GPIO33
           GND  (49) (50)  GND
        GPIO14  (51) (52)  GPIO34
        GPIO15  (53) (54)  GPIO35
           GND  (55) (56)  GND
        GPIO16  (57) (58)  GPIO36
        GPIO17  (59) (60)  GPIO37
           GND  (61) (62)  GND
        GPIO18  (63) (64)  GPIO38
        GPIO19  (65) (66)  GPIO39
           GND  (67) (68)  GND
        GPIO20  (69) (70)  GPIO40
        GPIO21  (71) (72)  GPIO41
           GND  (73) (74)  GND
        GPIO22  (75) (76)  GPIO42
        GPIO23  (77) (78)  GPIO43
           GND  (79) (80)  GND
        GPIO24  (81) (82)  GPIO44
        GPIO25  (83) (84)  GPIO45
           GND  (85) (86)  GND
        GPIO26  (87) (88)  GPIO46 1V8
        GPIO27  (89) (90)  GPIO47 1V8
           GND  (91) (92)  GND
      DSI0 DN1  (93) (94)  DSI1 DP0
      DSI0 DP1  (95) (96)  DSI1 DN0
           GND  (97) (98)  GND
      DSI0 DN0  (99) (100) DSI1 CP
      DSI0 DP0 (101) (102) DSI1 CN
           GND (103) (104) GND
       DSI0 CN (105) (106) DSI1 DP3
       DSI0 CP (107) (108) DSI1 DN3
           GND (109) (110) GND
     HDMI CK N (111) (112) DSI1 DP2
     HDMI CK P (113) (114) DSI1 DN2
           GND (115) (116) GND
     HDMI D0 N (117) (118) DSI1 DP1
     HDMI D0 P (119) (120) DSI1 DN1
           GND (121) (122) GND
     HDMI D1 N (123) (124) NC
     HDMI D1 P (125) (126) NC
           GND (127) (128) NC
     HDMI D2 N (129) (130) NC
     HDMI D2 P (131) (132) NC
           GND (133) (134) GND
      CAM1 DP3 (135) (136) CAM0 DP0
      CAM1 DN3 (137) (138) CAM0 DN0
           GND (139) (140) GND
      CAM1 DP2 (141) (142) CAM0 CP
      CAM1 DN2 (143) (144) CAM0 CN
           GND (145) (146) GND
       CAM1 CP (147) (148) CAM0 DP1
       CAM1 CN (149) (150) CAM0 DN1
           GND (151) (152) GND
      CAM1 DP1 (153) (154) NC
      CAM1 DN1 (155) (156) NC
           GND (157) (158) NC
      CAM1 DP0 (159) (160) NC
      CAM1 DN0 (161) (162) NC
           GND (163) (164) GND
        USB DP (165) (166) TVDAC
        USB DM (167) (168) USB OTGID
           GND (169) (170) GND
      HDMI CEC (171) (172) VC TRST N
      HDMI SDA (173) (174) VC TDI
      HDMI SCL (175) (176) VC TMS
           RUN (177) (178) VC TDO
      VDD CORE (179) (180) VC TCK
           GND (181) (182) GND
           1V8 (183) (184) 1V8
           1V8 (185) (186) 1V8
           GND (187) (188) GND
          VDAC (189) (190) VDAC
           3V3 (191) (192) 3V3
           3V3 (193) (194) 3V3
           GND (195) (196) GND
          VBAT (197) (198) VBAT
          VBAT (199) (200) VBAT

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi CM3 rev 1.0

| Item                     | Revision | RAM | Case | Power Supply | Storage  | OS                                             | Hostname | Notes |
| ------------------------ | -------- | --- | ---- | ------------ | -------- | ---------------------------------------------- | -------- | ----- |
| Raspberry Pi CM3 rev 1.0 | a020a0   | 1GB |      |              | 4GB eMMC | Raspberry Pi OS Lite (Legacy, 32-bit) - Buster |          |

#### Pinout

```
Description        : Raspberry Pi CM3 rev 1.0
Revision           : a020a0
SoC                : BCM2837
RAM                : 1GB
Storage            : eMMC / off-board
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 2
Display ports (DSI): 2

+---------------------------------------+
| O  Raspberry Pi CM3                 O |
 )   Version 1.0     +---+             (
|                    |SoC|              |
 )                   +---+             (
| O   _                               O |
|||||| ||||||||||||||||||||||||||||||||||

SODIMM:
           GND   (1) (2)   EMMC DISABLE N
         GPIO0   (3) (4)   NC / SDX VREF
         GPIO1   (5) (6)   NC / SDX VREF
           GND   (7) (8)   GND
         GPIO2   (9) (10)  NC / SDX CLK
         GPIO3  (11) (12)  NC / SDX CMD
           GND  (13) (14)  GND
         GPIO4  (15) (16)  NC / SDX D0
         GPIO5  (17) (18)  NC / SDX D1
           GND  (19) (20)  GND
         GPIO6  (21) (22)  NC / SDX D2
         GPIO7  (23) (24)  NC / SDX D3
           GND  (25) (26)  GND
         GPIO8  (27) (28)  GPIO28
         GPIO9  (29) (30)  GPIO29
           GND  (31) (32)  GND
        GPIO10  (33) (34)  GPIO30
        GPIO11  (35) (36)  GPIO31
           GND  (37) (38)  GND
 GPIO0-27 VREF  (39) (40)  GPIO0-27 VREF
GPIO28-45 VREF  (41) (42)  GPIO28-45 VREF
           GND  (43) (44)  GND
        GPIO12  (45) (46)  GPIO32
        GPIO13  (47) (48)  GPIO33
           GND  (49) (50)  GND
        GPIO14  (51) (52)  GPIO34
        GPIO15  (53) (54)  GPIO35
           GND  (55) (56)  GND
        GPIO16  (57) (58)  GPIO36
        GPIO17  (59) (60)  GPIO37
           GND  (61) (62)  GND
        GPIO18  (63) (64)  GPIO38
        GPIO19  (65) (66)  GPIO39
           GND  (67) (68)  GND
        GPIO20  (69) (70)  GPIO40
        GPIO21  (71) (72)  GPIO41
           GND  (73) (74)  GND
        GPIO22  (75) (76)  GPIO42
        GPIO23  (77) (78)  GPIO43
           GND  (79) (80)  GND
        GPIO24  (81) (82)  GPIO44
        GPIO25  (83) (84)  GPIO45
           GND  (85) (86)  GND
        GPIO26  (87) (88)  HDMI HPD N 1V8
        GPIO27  (89) (90)  EMMC EN N 1V8
           GND  (91) (92)  GND
      DSI0 DN1  (93) (94)  DSI1 DP0
      DSI0 DP1  (95) (96)  DSI1 DN0
           GND  (97) (98)  GND
      DSI0 DN0  (99) (100) DSI1 CP
      DSI0 DP0 (101) (102) DSI1 CN
           GND (103) (104) GND
       DSI0 CN (105) (106) DSI1 DP3
       DSI0 CP (107) (108) DSI1 DN3
           GND (109) (110) GND
     HDMI CK N (111) (112) DSI1 DP2
     HDMI CK P (113) (114) DSI1 DN2
           GND (115) (116) GND
     HDMI D0 N (117) (118) DSI1 DP1
     HDMI D0 P (119) (120) DSI1 DN1
           GND (121) (122) GND
     HDMI D1 N (123) (124) NC
     HDMI D1 P (125) (126) NC
           GND (127) (128) NC
     HDMI D2 N (129) (130) NC
     HDMI D2 P (131) (132) NC
           GND (133) (134) GND
      CAM1 DP3 (135) (136) CAM0 DP0
      CAM1 DN3 (137) (138) CAM0 DN0
           GND (139) (140) GND
      CAM1 DP2 (141) (142) CAM0 CP
      CAM1 DN2 (143) (144) CAM0 CN
           GND (145) (146) GND
       CAM1 CP (147) (148) CAM0 DP1
       CAM1 CN (149) (150) CAM0 DN1
           GND (151) (152) GND
      CAM1 DP1 (153) (154) NC
      CAM1 DN1 (155) (156) NC
           GND (157) (158) NC
      CAM1 DP0 (159) (160) NC
      CAM1 DN0 (161) (162) NC
           GND (163) (164) GND
        USB DP (165) (166) TVDAC
        USB DM (167) (168) USB OTGID
           GND (169) (170) GND
      HDMI CEC (171) (172) VC TRST N
      HDMI SDA (173) (174) VC TDI
      HDMI SCL (175) (176) VC TMS
           RUN (177) (178) VC TDO
      VDD CORE (179) (180) VC TCK
           GND (181) (182) GND
           1V8 (183) (184) 1V8
           1V8 (185) (186) 1V8
           GND (187) (188) GND
          VDAC (189) (190) VDAC
           3V3 (191) (192) 3V3
           3V3 (193) (194) 3V3
           GND (195) (196) GND
          VBAT (197) (198) VBAT
          VBAT (199) (200) VBAT

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi CM3+ rev 1.0

| Item                      | Revision | RAM | Case | Power Supply | Storage   | OS                                  | Hostname | Notes |
| ------------------------- | -------- | --- | ---- | ------------ | --------- | ----------------------------------- | -------- | ----- |
| Raspberry Pi CM3+ rev 1.0 | a02100   | 1GB |      |              | 32GB eMMC | Raspberry Pi OS (64-bit) - Bookworm |          |
| Raspberry Pi CM3+ rev 1.0 | a02100   | 1GB |      |              |           |                                     |          |

#### Pinout

```
Description        : Raspberry Pi CM3+ rev 1.0
Revision           : a02100
SoC                : BCM2837
RAM                : 1GB
Storage            : eMMC / off-board
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 2
Display ports (DSI): 2

+---------------------------------------+
| O  Raspberry Pi CM3+                O |
 )   Version 1.0      ,---.            (
|                     |SoC|             |
 )                    `---'            (
| O   _                               O |
|||||| ||||||||||||||||||||||||||||||||||

SODIMM:
           GND   (1) (2)   EMMC DISABLE N
         GPIO0   (3) (4)   NC / SDX VREF
         GPIO1   (5) (6)   NC / SDX VREF
           GND   (7) (8)   GND
         GPIO2   (9) (10)  NC / SDX CLK
         GPIO3  (11) (12)  NC / SDX CMD
           GND  (13) (14)  GND
         GPIO4  (15) (16)  NC / SDX D0
         GPIO5  (17) (18)  NC / SDX D1
           GND  (19) (20)  GND
         GPIO6  (21) (22)  NC / SDX D2
         GPIO7  (23) (24)  NC / SDX D3
           GND  (25) (26)  GND
         GPIO8  (27) (28)  GPIO28
         GPIO9  (29) (30)  GPIO29
           GND  (31) (32)  GND
        GPIO10  (33) (34)  GPIO30
        GPIO11  (35) (36)  GPIO31
           GND  (37) (38)  GND
 GPIO0-27 VREF  (39) (40)  GPIO0-27 VREF
GPIO28-45 VREF  (41) (42)  GPIO28-45 VREF
           GND  (43) (44)  GND
        GPIO12  (45) (46)  GPIO32
        GPIO13  (47) (48)  GPIO33
           GND  (49) (50)  GND
        GPIO14  (51) (52)  GPIO34
        GPIO15  (53) (54)  GPIO35
           GND  (55) (56)  GND
        GPIO16  (57) (58)  GPIO36
        GPIO17  (59) (60)  GPIO37
           GND  (61) (62)  GND
        GPIO18  (63) (64)  GPIO38
        GPIO19  (65) (66)  GPIO39
           GND  (67) (68)  GND
        GPIO20  (69) (70)  GPIO40
        GPIO21  (71) (72)  GPIO41
           GND  (73) (74)  GND
        GPIO22  (75) (76)  GPIO42
        GPIO23  (77) (78)  GPIO43
           GND  (79) (80)  GND
        GPIO24  (81) (82)  GPIO44
        GPIO25  (83) (84)  GPIO45
           GND  (85) (86)  GND
        GPIO26  (87) (88)  HDMI HPD N 1V8
        GPIO27  (89) (90)  EMMC EN N 1V8
           GND  (91) (92)  GND
      DSI0 DN1  (93) (94)  DSI1 DP0
      DSI0 DP1  (95) (96)  DSI1 DN0
           GND  (97) (98)  GND
      DSI0 DN0  (99) (100) DSI1 CP
      DSI0 DP0 (101) (102) DSI1 CN
           GND (103) (104) GND
       DSI0 CN (105) (106) DSI1 DP3
       DSI0 CP (107) (108) DSI1 DN3
           GND (109) (110) GND
     HDMI CK N (111) (112) DSI1 DP2
     HDMI CK P (113) (114) DSI1 DN2
           GND (115) (116) GND
     HDMI D0 N (117) (118) DSI1 DP1
     HDMI D0 P (119) (120) DSI1 DN1
           GND (121) (122) GND
     HDMI D1 N (123) (124) NC
     HDMI D1 P (125) (126) NC
           GND (127) (128) NC
     HDMI D2 N (129) (130) NC
     HDMI D2 P (131) (132) NC
           GND (133) (134) GND
      CAM1 DP3 (135) (136) CAM0 DP0
      CAM1 DN3 (137) (138) CAM0 DN0
           GND (139) (140) GND
      CAM1 DP2 (141) (142) CAM0 CP
      CAM1 DN2 (143) (144) CAM0 CN
           GND (145) (146) GND
       CAM1 CP (147) (148) CAM0 DP1
       CAM1 CN (149) (150) CAM0 DN1
           GND (151) (152) GND
      CAM1 DP1 (153) (154) NC
      CAM1 DN1 (155) (156) NC
           GND (157) (158) NC
      CAM1 DP0 (159) (160) NC
      CAM1 DN0 (161) (162) NC
           GND (163) (164) GND
        USB DP (165) (166) TVDAC
        USB DM (167) (168) USB OTGID
           GND (169) (170) GND
      HDMI CEC (171) (172) VC TRST N
      HDMI SDA (173) (174) VC TDI
      HDMI SCL (175) (176) VC TMS
           RUN (177) (178) VC TDO
      VDD CORE (179) (180) VC TCK
           GND (181) (182) GND
           1V8 (183) (184) 1V8
           1V8 (185) (186) 1V8
           GND (187) (188) GND
          VDAC (189) (190) VDAC
           3V3 (191) (192) 3V3
           3V3 (193) (194) 3V3
           GND (195) (196) GND
          VBAT (197) (198) VBAT
          VBAT (199) (200) VBAT

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi CM4S

| Item                 | Revision | RAM | Case                                                                                             | Power Supply | Storage   | OS                                | Hostname | Notes                                                       |
| -------------------- | -------- | --- | ------------------------------------------------------------------------------------------------ | ------------ | --------- | --------------------------------- | -------- | ----------------------------------------------------------- |
| Raspberry Pi CM4S R2 | a03150   | 1GB | [Compute Module I/O Board V3.0](https://www.raspberrypi.com/products/compute-module-io-board-v3) |              | 16GB eMMC | Raspberry Pi OS (64-bit) - Trixie |          | With CMIO-DISPLAY V1.1 Adapter and CMIO-CAMERA V1.1 Adapter |

### Raspberry Pi CM4 rev 1.0

| Item                     | Revision | RAM | Case                                                   | Power Supply | Storage   | OS                                  | Hostname | Notes                                                                                                                 |
| ------------------------ | -------- | --- | ------------------------------------------------------ | ------------ | --------- | ----------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| Raspberry Pi CM4 rev 1.0 | b03140   | 2GB | [BigTreeTech PI4B V1.0](https://bttwiki.com/PI4B.html) |              | 32GB eMMC | Raspberry Pi OS (64-bit) - Bookworm | pi4b     | With [52Pi Tall CM4 Heatsink](https://52pi.com/products/52pi-aluminum-alloy-cnc-heatsink-for-raspberry-pi-cm4-module) |

#### Benchmarks

| Benchmark                                                    | Single-Core | Multi-Core |
| ------------------------------------------------------------ | ----------- | ---------- |
| [Geekbench 5](https://browser.geekbench.com/v5/cpu/22867024) | 233         | 665        |

#### Pinout

```
Description        : Raspberry Pi CM4 rev 1.0
Revision           : b03140
SoC                : BCM2711
RAM                : 2GB
Storage            : eMMC / off-board
USB ports          : 2 (of which 0 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 2
Display ports (DSI): 2

,--csi1---dsi0---dsi1-----------,-------------.-----------.
|  ----   ----   ---- J2 ooooooo|             |oo1        |
c|    Pi CM4  Rev 1.0    1oooooo|        Wi   |J3         |
s|    IO Board                  |        Fi   |           |
i|          J6 2o               |         +--+|  |P|      |
| J8           1o               |  ,----. |eM||  }-{      |
| oooooooooooooooooooo          |  |SoC | |MC||  |C|      |
| 1ooooooooooooooooooo   J9     |  |    | +--+|  |I|      |
| ,---.                  12     |  `----'     |  |e|      |
|( =O |                  oo     |  +----+     |           |
| ) + |                         |  |RAM |     |           |
|( =O |                         `--+----+-----'           |
| `---'                                                   |
|   oo1 J1                                                |
|                                                         |
|                          |Net | |USB|     |uSD|      |p||
|    |HDMI|   |HDMI|       |    | | 2 | usb |   |      |w||
`----| 0  |---| 1  |-------|    |-|   |-| |------------|r|'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J1:
GLOBAL ENABLE (1)
          GND (2)
          RUN (3)

J2:
1-2 DISABLE eMMC BOOT  (1) (2)  1-2 DISABLE eMMC BOOT
3-4 WRITE-PROT EEPROM  (3) (4)  3-4 WRITE-PROT EEPROM
         AIN0 MXL7704  (5) (6)  AIN1 MXL7704
                  GND  (7) (8)  SYNC_IN
             SYNC OUT  (9) (10) GND
               TV OUT (11) (12) GND
           13-14 WAKE (13) (14) 13-14 WAKE

J3:
WL DISABLE (1)
       GND (2)
BT DISABLE (3)

J6:
1-2 CAM0+DISP0 (1) (2) 1-2 CAM0+DISP0
3-4 CAM0+DISP0 (3) (4) 3-4 CAM0+DISP0

J9:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi CM4 rev 1.1

| Item                     | Revision | RAM | Case                                                                                 | Power Supply                                 | Storage                                                                                                       | OS                                  | Hostname | Notes                                                                                                                                                                    |
| ------------------------ | -------- | --- | ------------------------------------------------------------------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Raspberry Pi CM4 rev 1.1 | d03141   | 8GB | [Waveshare CM4 IO Board Case (A)](https://www.waveshare.com/cm4-io-board-case-a.htm) | Generic 12V 3A Power Supply with Barrel Jack | [Samsung 970 EVO Plus 250GB NVMe SSD](https://pipci.jeffgeerling.com/cards_m2/samsung-970-evo-plus-nvme.html) | Raspberry Pi OS (64-bit) - Bookworm | cm4      | With [Waveshare PCIe to M.2 (B)](https://www.waveshare.com/pcie-to-m.2-b.htm), [Waveshare CM4 Heatsink](https://www.waveshare.com/cm4-heatsink.htm) and [DACBerry 400 S] |

#### Benchmarks

| Benchmark                                                    | Single-Core | Multi-Core |
| ------------------------------------------------------------ | ----------- | ---------- |
| [Geekbench 5](https://browser.geekbench.com/v5/cpu/22880016) | 234         | 668        |

#### Pinout

```
Description        : Raspberry Pi CM4 rev 1.1
Revision           : d03141
SoC                : BCM2711
RAM                : 8GB
Storage            : eMMC / off-board
USB ports          : 2 (of which 0 USB3)
Ethernet ports     : 1 (1000Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 2
Display ports (DSI): 2

,--csi1---dsi0---dsi1-----------,-------------.-----------.
|  ----   ----   ---- J2 ooooooo|             |oo1        |
c|    Pi CM4  Rev 1.1    1oooooo|        Wi   |J3         |
s|    IO Board                  |        Fi   |           |
i|          J6 2o               |         +--+|  |P|      |
| J8           1o               |  ,----. |eM||  }-{      |
| oooooooooooooooooooo          |  |SoC | |MC||  |C|      |
| 1ooooooooooooooooooo   J9     |  |    | +--+|  |I|      |
| ,---.                  12     |  `----'     |  |e|      |
|( =O |                  oo     |  +----+     |           |
| ) + |                         |  |RAM |     |           |
|( =O |                         `--+----+-----'           |
| `---'                                                   |
|   oo1 J1                                                |
|                                                         |
|                          |Net | |USB|     |uSD|      |p||
|    |HDMI|   |HDMI|       |    | | 2 | usb |   |      |w||
`----| 0  |---| 1  |-------|    |-|   |-| |------------|r|'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

J1:
GLOBAL ENABLE (1)
          GND (2)
          RUN (3)

J2:
1-2 DISABLE eMMC BOOT  (1) (2)  1-2 DISABLE eMMC BOOT
3-4 WRITE-PROT EEPROM  (3) (4)  3-4 WRITE-PROT EEPROM
         AIN0 MXL7704  (5) (6)  AIN1 MXL7704
                  GND  (7) (8)  SYNC_IN
             SYNC OUT  (9) (10) GND
               TV OUT (11) (12) GND
           13-14 WAKE (13) (14) 13-14 WAKE

J3:
WL DISABLE (1)
       GND (2)
BT DISABLE (3)

J6:
1-2 CAM0+DISP0 (1) (2) 1-2 CAM0+DISP0
3-4 CAM0+DISP0 (3) (4) 3-4 CAM0+DISP0

J9:
TR01 TAP (1) (2) TR00 TAP
TR03 TAP (3) (4) TR02 TAP

For further information, please refer to https://pinout.xyz/
```

## Raspberry Pi Pico

![Board designed for tinkering using a Pi Pico](/assets/blog/single-board-computers/maker-pi-pico.jpg)

### Pico

| Item                                 | Case                                                                                                                  | Flashed with      | Notes                               |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------- |
| Raspberry Pi Bare Chip RP2040        |                                                                                                                       |                   | In pick & place component packaging |
| Raspberry Pi Pico                    |                                                                                                                       |                   | In pick & place component packaging |
| Raspberry Pi Pico (Soldered Headers) | [SB Components Pico 3V Relay](https://shop.sb-components.co.uk/products/pico-3v-relay-hat)                            |                   | In anti-static bag                  |
| Raspberry Pi Pico (Soldered Headers) | [SB Components Pico Motor Driver](https://shop.sb-components.co.uk/products/pico-motor-driver)                        |                   | In anti-static bag                  |
| Raspberry Pi Pico (Soldered Headers) | [SB Components Pico Zero Expansion Board](https://shop.sb-components.co.uk/products/pico-zero-expansion)              |                   | In anti-static bag                  |
| Raspberry Pi Pico (Soldered Headers) | [SB Components Raspberry Pi HAT Expansion](https://shop.sb-components.co.uk/products/raspberry-pi-pico-hat-expansion) |                   | In anti-static bag                  |
| Raspberry Pi Pico H                  | [Macro Pi](https://www.thingiverse.com/thing:5817044)                                                                 | [PiPicoMacroKeys] | In anti-static bag                  |
| Raspberry Pi Pico H                  | [Maker Pi Pico](https://www.cytron.io/p-maker-pi-pico-simplifying-raspberry-pi-pico-for-beginners-and-kits)           | [MicroPython]     | Boxed                               |

### Pico W

| Item                 | Case                                                          | Flashed with           | Notes                               |
| -------------------- | ------------------------------------------------------------- | ---------------------- | ----------------------------------- |
| Raspberry Pi Pico W  |                                                               |                        | In pick & place component packaging |
| Raspberry Pi Pico W  | [Nevermore StealthMax](nevermore-filter#nevermore-stealthmax) | [Nevermore Controller] | In pick & place component packaging |
| Raspberry Pi Pico WH |                                                               | [ESPHome]              | Boxed                               |

### Pico 2

| Item                  | Case | Flashed with | Notes                               |
| --------------------- | ---- | ------------ | ----------------------------------- |
| Raspberry Pi Pico 2   |      |              | In pick & place component packaging |
| Raspberry Pi Pico 2   |      |              | In anti-static bag                  |
| Raspberry Pi Pico 2 H |      |              | In anti-static bag                  |

### Pico 2 W

| Item                   | Case | Flashed with | Notes                               |
| ---------------------- | ---- | ------------ | ----------------------------------- |
| Raspberry Pi Pico 2 W  |      |              | In pick & place component packaging |
| Raspberry Pi Pico 2 WH |      |              | In anti-static bag                  |

### Branded

| Item                                                                         | Case                                                                           | Flashed with       | Notes                 |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------ | --------------------- |
| [Datanoise Pico ADK](https://github.com/DatanoiseTV/PicoADK-Hardware)        | Eurorack Module                                                                | [PicoADK Firmware] | In original packaging |
| [Pimoroni Badger 2040](https://shop.pimoroni.com/products/badger-2040)       | [Case for Pimoroni Badger 2040](https://www.printables.com/model/549103/files) | [Badger OS]        | In original packaging |
| [SB Components PiSquare](https://shop.sb-components.co.uk/products/pisquare) |                                                                                |                    | In original packaging |

```
╭───────────────────────────────────────── Raspberry Pi Pico Pinout ─────────────────────────────────────────╮
│                                                 ┏━━━━━┓                                                    │
│                                            ┏━━━━┫     ┣━━━━┓                                               │
│ PWM0 A UART0 TX  I2C0 SDA SPI0 RX      GP0 ┃◎   ┗━━━━━┛   ◎┃ VBUS                                          │
│ PWM0 B UART0 RX  I2C0 SCL SPI0 CSn     GP1 ┃◎ ▩           ◎┃ VSYS                                          │
│                                     Ground ┃▣ └─GP25      ▣┃ Ground                                        │
│ PWM1 A UART0 CTS I2C1 SDA SPI0 SCK     GP2 ┃◎  ▒▒▒        ◎┃ 3v3 En                                        │
│ PWM1 B UART0 RTS I2C1 SCL SPI0 TX      GP3 ┃◎  ▒▒▒        ◎┃ 3v3 Out                                       │
│ PWM2 A UART1 TX  I2C0 SDA SPI0 RX      GP4 ┃◎             ◎┃ ADC VRef                                      │
│ PWM2 B UART1 RX  I2C0 SCL SPI0 CSn     GP5 ┃◎             ◎┃ GP28 / A2  SPI1 RX  I2C0 SDA UART0 TX  PWM6 A │
│                                     Ground ┃▣             ▣┃ ADC Ground                                    │
│ PWM3 A UART1 CTS I2C1 SDA SPI0 SCK     GP6 ┃◎   ▓▓▓▓▓▓▓   ◎┃ GP27 / A1  SPI1 TX  I2C1 SCL UART1 RTS PWM5 B │
│ PWM3 B UART1 RTS I2C1 SCL SPI0 TX      GP7 ┃◎   ▓▓▓▓▓▓▓   ◎┃ GP26 / A0  SPI1 SCK I2C1 SDA UART1 CTS PWM5 A │
│ PWM4 A UART1 TX  I2C0 SDA SPI1 RX      GP8 ┃◎   ▓▓▓▓▓▓▓   ◎┃ run                                           │
│ PWM4 B UART1 RX  I2C0 SCL SPI1 CSn     GP9 ┃◎   ▓▓▓▓▓▓▓   ◎┃ GP22       SPI0 SCK I2C1 SDA UART1 CTS PWM3 A │
│                                     Ground ┃▣             ▣┃ Ground                                        │
│ PWM5 A UART1 CTS I2C1 SDA SPI1 SCK    GP10 ┃◎             ◎┃ GP21       SPI0 CSn I2C0 SCL UART1 RX  PWM2 B │
│ PWM5 B UART1 RTS I2C1 SCL SPI1 TX     GP11 ┃◎             ◎┃ GP20       SPI0 RX  I2C0 SDA UART1 TX  PWM2 A │
│ PWM6 A UART0 TX  I2C0 SDA SPI1 RX     GP12 ┃◎             ◎┃ GP19       SPI0 TX  I2C1 SCL UART0 RTS PWM1 B │
│ PWM6 B UART0 RX  I2C0 SCL SPI1 CSn    GP13 ┃◎             ◎┃ GP18       SPI0 SCK I2C1 SDA UART0 CTS PWM1 A │
│                                     Ground ┃▣             ▣┃ Ground                                        │
│ PWM7 A UART0 CTS I2C1 SDA SPI1 SCK    GP14 ┃◎             ◎┃ GP17       SPI0 CSn I2C0 SCL UART0 RX  PWM0 B │
│ PWM7 B UART0 RTS I2C1 SCL SPI1 TX     GP15 ┃◎    ◎ ▣ ◎    ◎┃ GP16       SPI0 RX  I2C0 SDA UART0 TX  PWM0 A │
│                                            ┗━━━━━━━━━━━━━━━┛                                               │
│ @gadgetoid                                                                                                 │
│ https://pico.pinout.xyz                                                                                    │
╰────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
```

## Raspberry Pi Zero

### Raspberry Pi Zero rev 1.2

| Item                      | Revision | RAM   | Case | Storage | OS  | hostname | Notes |
| ------------------------- | -------- | ----- | ---- | ------- | --- | -------- | ----- |
| Raspberry Pi Zero rev 1.2 | 900092   | 512MB |      |         |     |          |

#### Pinout

```
Description        : Raspberry Pi Zero rev 1.2
Revision           : 900092
SoC                : BCM2835
RAM                : 512MB
Storage            : MicroSD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 0
Display ports (DSI): 0

,--oooooooooooooooooooo---.
|  1ooooooooooooooooooo J8|
---+ PiZero      RUN o1   |
 sd| V1.2 +---+   TV 1o   |
---+      |SoC|           |
| hdmi    +---+   usb pwr |
`-|  |------------| |-| |-'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

RUN:
RUN (1)
GND (2)

TV:
COMPOSITE (1)
      GND (2)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi Zero rev 1.3

| Item                      | Revision | RAM   | Case                       | Storage | OS  | hostname | Notes |
| ------------------------- | -------- | ----- | -------------------------- | ------- | --- | -------- | ----- |
| Raspberry Pi Zero rev 1.3 | 900093   | 512MB | [8086.net ZeroDongle]      |         |     |          |
| Raspberry Pi Zero rev 1.3 | 900093   | 512MB | [8086.net ZeroMicroDongle] |         |     |          |

#### Pinout

```
Description        : Raspberry Pi Zero rev 1.3
Revision           : 900093
SoC                : BCM2835
RAM                : 512MB
Storage            : MicroSD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : False
Bluetooth          : False
Camera ports (CSI) : 1
Display ports (DSI): 0

,--oooooooooooooooooooo---.
|  1ooooooooooooooooooo J8|
---+ PiZero      RUN o1   c|
 sd| V1.3 +---+   TV 1o   s|
---+      |SoC|           i|
| hdmi    +---+   usb pwr |
`-|  |------------| |-| |-'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

RUN:
RUN (1)
GND (2)

TV:
COMPOSITE (1)
      GND (2)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi Zero W rev 1.1

| Item                         | Revision | RAM   | Case                                                                                                                        | Storage                 | OS                                                                    | hostname | Notes                                                                                                           |
| ---------------------------- | -------- | ----- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------- | --------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| Raspberry Pi Zero W rev 1.1  | 9000c1   | 512MB | [8086.net Cluster Hat] v2.5 & [Official Raspberry Pi Zero Case] (Camera Lid)                                                |                         |                                                                       | camera1  | With Generic Raspberry Pi Camera Rev 1.3                                                                        |
| Raspberry Pi Zero W rev 1.1  | 9000c1   | 512MB | [8086.net Cluster Hat] v2.5 & [Official Raspberry Pi Zero Case] (Camera Lid)                                                |                         |                                                                       | camera2  | With Generic Raspberry Pi Camera Rev 1.3                                                                        |
| Raspberry Pi Zero W rev 1.1  | 9000c1   | 512MB | [8086.net Cluster Hat] v2.5 & [Official Raspberry Pi Zero Case] (Camera Lid)                                                |                         |                                                                       |          |
| Raspberry Pi Zero W rev 1.1  | 9000c1   | 512MB | [8086.net Cluster Hat] v2.5 & [Official Raspberry Pi Zero Case] (Camera Lid)                                                |                         |                                                                       |          |
| Raspberry Pi Zero WH rev 1.1 | 9000c1   | 512MB | [Pi Zero Case for Waveshare 2.13" eInk Display](https://thepihut.com/products/pi-zero-case-for-waveshare-2-13-eink-display) |                         |                                                                       |          | With Waveshare 2.13" eInk Display                                                                               |
| Raspberry Pi Zero WH rev 1.1 | 9000c1   | 512MB | [PaPiRus Zero Case](https://uk.pi-supply.com/products/papirus-zero-case)                                                    | 16GB MicroSD (Kingston) | [Jayofelony Pwnagotchi](https://github.com/jayofelony/pwnagotchi)     | pete     | With [PaPiRus Zero eInk Screen pHAT](https://uk.pi-supply.com/products/papirus-zero-epaper-screen-phat-pi-zero) |
| Raspberry Pi Zero WH rev 1.1 | 9000c1   | 512MB | [TV HAT Case for Pi Zero (v2.0)](https://thepihut.com/products/tv-uhat-case-for-raspberry-pi-zero-zerow)                    |                         |                                                                       |          | With Raspberry Pi TV HAT                                                                                        |
| Raspberry Pi Zero WH rev 1.1 | 9000c1   | 512MB | [AZ-Touch Pi Zero](https://www.hwhardsoft.de/english/projects/az-touch-pi0/)                                                |                         | [Weather Station](https://github.com/HWHardsoft/AZ-Touch-Pi0-Weather) |          |

#### Pinout

```
Description        : Raspberry Pi Zero W rev 1.1
Revision           : 9000c1
SoC                : BCM2835
RAM                : 512MB
Storage            : MicroSD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 0

,--oooooooooooooooooooo---.
|  1ooooooooooooooooooo J8|
---+ PiZero W    RUN o1   c|
 sd| V1.1 +---+   TV 1o   s|
---+      |SoC|           i|
| hdmi    +---+   usb pwr |
`-|  |------------| |-| |-'

J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

RUN:
RUN (1)
GND (2)

TV:
COMPOSITE (1)
      GND (2)

For further information, please refer to https://pinout.xyz/
```

### Raspberry Pi Zero2W rev 1.0

| Item                         | Revision | RAM   | Case                                     | Storage                  | OS                                                     | hostname | Notes |
| ---------------------------- | -------- | ----- | ---------------------------------------- | ------------------------ | ------------------------------------------------------ | -------- | ----- |
| Raspberry Pi Zero2WH rev 1.0 | 902120   | 512MB | [LDO Raspberry Pi Zero USB Expander PCB] | 64GB MicroSD (Integral)  | [MainsailOS]                                           | voron0   |
| Raspberry Pi Zero2W rev 1.0  | 902120   | 512MB | [Voron 1.8](printer-voron-1.8)           | 64GB MicroSD (Integral)  | [MainsailOS]                                           | voron1   |
| Raspberry Pi Zero2W rev 1.0  | 902120   | 512MB | [Retroflag GPi CASE 2W]                  | 32GB MicroSD (Mingsford) | [RetroPie]                                             | gpi      |
| Raspberry Pi Zero2W rev 1.0  | 902120   | 512MB | [8086.net Cluster Hat] v2.4              | 32GB MicroSD (Integral)  | [Raspberry Pi OS Lite (64-bit) - Bookworm ClusterCTRL] | p1       |
| Raspberry Pi Zero2W rev 1.0  | 902120   | 512MB | [8086.net Cluster Hat] v2.4              | 32GB MicroSD (Integral)  | [Raspberry Pi OS Lite (64-bit) - Bookworm ClusterCTRL] | p2       |
| Raspberry Pi Zero2W rev 1.0  | 902120   | 512MB | [8086.net Cluster Hat] v2.4              | 32GB MicroSD (Integral)  | [Raspberry Pi OS Lite (64-bit) - Bookworm ClusterCTRL] | p3       |
| Raspberry Pi Zero2W rev 1.0  | 902120   | 512MB | [8086.net Cluster Hat] v2.4              | 32GB MicroSD (Integral)  | [Raspberry Pi OS Lite (64-bit) - Bookworm ClusterCTRL] | p4       |

#### Pinout

```
Description        : Raspberry Pi Zero2W rev 1.0
Revision           : 902120
SoC                : BCM2837
RAM                : 512MB
Storage            : MicroSD
USB ports          : 1 (of which 0 USB3)
Ethernet ports     : 0 (0Mbps max. speed)
Wi-fi              : True
Bluetooth          : True
Camera ports (CSI) : 1
Display ports (DSI): 0

,--oooooooooooooooooooo---.
|  1ooooooooooooooooooo J8|
---+     +---+  PiZero2W  c|
 sd|     |SoC|   Wi V1.0  s|
---+     +---+   Fi       i|
| hdmi            usb pwr |
`-|  |------------| |-| |-'


J8:
   3V3  (1) (2)  5V
 GPIO2  (3) (4)  5V
 GPIO3  (5) (6)  GND
 GPIO4  (7) (8)  GPIO14
   GND  (9) (10) GPIO15
GPIO17 (11) (12) GPIO18
GPIO27 (13) (14) GND
GPIO22 (15) (16) GPIO23
   3V3 (17) (18) GPIO24
GPIO10 (19) (20) GND
 GPIO9 (21) (22) GPIO25
GPIO11 (23) (24) GPIO8
   GND (25) (26) GPIO7
 GPIO0 (27) (28) GPIO1
 GPIO5 (29) (30) GND
 GPIO6 (31) (32) GPIO12
GPIO13 (33) (34) GND
GPIO19 (35) (36) GPIO16
GPIO26 (37) (38) GPIO20
   GND (39) (40) GPIO21

For further information, please refer to https://pinout.xyz/
```

# STMicroelectronics

| Item                                                                                                                         | Case                                          | Flashed with       | Hostname | Notes                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STM32F103C8T6                                                                                                                |                                               |                    |          | [Received this as part of a bundle](https://www.amazon.co.uk/dp/B09KP9BF9Q) when purchasing an ST-Link to re-flash the bootloader of [Fly RRF E3](#mellow) |
| [Seeed Studio XIAO SAMD21](https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0+-p-4426.html) | [ERCF Easy BRD](voron-hardware#ercf-easy-brd) | [Klipper Firmware] |          |
| [Seeed Studio XIAO SAMD21](https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0+-p-4426.html) | [ERCF Easy BRD](voron-hardware#ercf-easy-brd) | [Klipper Firmware] |          |

# Teensy

![Retro telephone used as a guestbook at my wedding](/assets/blog/single-board-computers/teensy-audio-guestbook.jpg)

| Item       | Case            | Flashed with                                                            | Notes                                                                                             |
| ---------- | --------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Teensy 4.0 | Retro Telephone | [Audio Guestbook](https://github.com/playfultechnology/audio-guestbook) | With [Audio Board for Teensy 4](https://thepihut.com/products/audio-adapter-board-for-teensy-4-0) |

[Accessories]: #
[8086.net CDC Serial Adapter]: https://8086.net/products#80860031 'Micro USB CDC Serial Adaptor (3V3)'
[8086.net Cluster Hat]: https://8086.support/content/23/116/en/what-are-the-differences-in-cluster-hat-versions.html 'What are the differences in Cluster HAT versions?'
[8086.net ZeroDongle]: https://8086.net/products#80860007 'Turns your Raspberry Pi Zero (all versions) into a USB dongle with no soldering'
[8086.net ZeroMicroDongle]: https://8086.net/products#80860008 'Connect your Raspberry Pi Zero or Pi Zero W[H] directly to peripherals with a Micro USB port such as the Official Raspberry Pi Keyboard'
[Adafruit Prototyping Pi Plate]: https://www.adafruit.com/product/801 'Adafruit Prototyping Pi Plate Kit for Raspberry Pi'
[Adafruit RGB Negative LCD]: https://www.adafruit.com/product/1110 'Adafruit RGB Negative 16x2 LCD+Keypad Kit for Raspberry Pi'
[DACBerry 400 S]: https://www.osaelectronics.com/learn/tutorials/dacberry-400-series-quick-start-guide 'DACBerry 400 Series Quick Start Guide'
[FlightAware Pro Stick Plus]: https://thepihut.com/products/flightaware-pro-stick-plus-usb-sdr-ads-b-receiver 'FlightAware Pro Stick Plus (USB SDR ADS-B Receiver)'
[Monk Makes Air Quality for Raspberry Pi]: https://monkmakes.com/pi_aq 'Monk Makes Air Quality Kit for Raspberry Pi'
[Official Raspberry Pi 4 Case Fan]: https://www.raspberrypi.com/products/raspberry-pi-4-case-fan 'Raspberry Pi 4 Case Fan'
[Official Raspberry Pi Active Cooler]: https://www.raspberrypi.com/products/active-cooler 'Raspberry Pi Active Cooler'
[PiFace Digital]: https://www.raspberryconnect.com/projects/42-hardware-addons/124-piface-digital 'PiFace Digital'
[Pimoroni Blinkt]: https://shop.pimoroni.com/products/blinkt 'Eight super-bright RGB LED indicators, ideal for adding visual notifications to your Raspberry Pi on their own or on a pHAT stacking header'
[Pimoroni PiGlow]: https://shop.pimoroni.com/products/piglow 'The PiGlow is a small add on board for the Raspberry Pi that provides 18 individually controllable LEDs'
[Sense Hat]: https://www.raspberrypi.com/documentation/accessories/sense-hat.html 'Raspberry Pi Sense HAT'
[Cases]: #
[Adafruit Pi Box]: https://www.adafruit.com/product/859 'Adafruit Pi Box - Enclosure for Raspberry Pi Model A or B'
[CanaKit Raspberry Pi Case (Black)]: https://www.canakit.com/oneninedesign-pi-case.html 'Raspberry Pi 3 Case - Premium Black (Not Compatible with Pi 4)'
[CanaKit Raspberry Pi Case (Clear)]: https://www.canakit.com/raspberry-pi-clear-case.html 'Raspberry Pi 3 Case - Premium Clear (Not Compatible with Pi 4)'
[Cluster Hat Case]: https://thepihut.com/products/cluster-hat-case 'Cluster HAT Case v3.0'
[Flirc Aluminium Pi 3 Case]: https://thepihut.com/products/flirc-raspberry-pi-3-b-case 'FLIRC Raspberry Pi 3 Case'
[Flirc Aluminium Pi 4 Case]: https://thepihut.com/products/flirc-raspberry-pi-4-case 'FLIRC Raspberry Pi 4 Case'
[LDO Raspberry Pi Zero USB Expander PCB]: https://www.onetwo3d.co.uk/product/ldo-raspberry-pi-zero-usb-expander-pcb?wlr_ref=REF-ULH-QWV 'LDO Raspberry Pi Zero USB Expander PCB'
[ModMyPi VESA-Pi+ Model A+ Case]: https://thepihut.com/blogs/raspberry-pi-tutorials/raspberry-pi-3-model-a-vesa-case-assembly-guide 'Raspberry Pi 3 Model A+ VESA Case Assembly Guide'
[Official Raspberry Pi A+ Case]: https://www.raspberrypi.com/products/raspberry-pi-a-case 'Raspberry Pi A+ Case'
[Official Raspberry Pi 4 Case]: https://www.raspberrypi.com/products/raspberry-pi-4-case 'Raspberry Pi 4 Case'
[Official Raspberry Pi 5 Case]: https://www.raspberrypi.com/products/raspberry-pi-5-case 'Raspberry Pi Case for Raspberry Pi 5'
[Official Raspberry Pi Zero Case]: https://www.raspberrypi.com/products/raspberry-pi-zero-case 'Raspberry Pi Zero Case'
[pi-top\[4\] DIY Edition]: https://knowledgebase.pi-top.com/knowledge/diy-tech-spec 'pi-top[4] DIY Specification'
[pi-top\[4\]]: https://knowledgebase.pi-top.com/knowledge/pi-top4-setup 'Getting started with the pi-top[4]'
[pi-top Foundation Kit]: https://knowledgebase.pi-top.com/knowledge/foundation-kit 'Foundation Kit contents'
[Retroflag Dream Case]: https://retroflag.com/dream-case.html 'Retroflag Dream Case'
[Retroflag GPi CASE 2W]: https://retroflag.com/gpi_case_2w.html 'Retroflag GPi CASE 2W'
[Retroflag MegaPi Case M]: https://retroflag.com/MEGAPi-CASE-M.html 'Retroflag MegaPi Case M'
[Retroflag NESPi Case+]: https://retroflag.com/nespi-case-plus.html 'Retroflag NESPi Case+'
[Retroflag PiStation Case + LCD]: https://retroflag.com/pistation-case.html 'Retroflag PiStation Case + LCD'
[Retroflag SuperPi Case J]: https://retroflag.com/SUPERPi-CASE-J.html 'Retroflag SuperPi Case J'
[Sense Hat Case]: https://thepihut.com/products/sense-hat-case-for-raspberry-pi-4 'Sense HAT Case for Raspberry Pi 4'
[Tecmojo 1U Rack Mount SBC Shelf]: https://tecmojo.com/products/tecmojo-1u-rack-mount-sbc-shelf-3-94-depth-for-10-server-rack-network-cabinet 'Tecmojo 1U Rack Mount SBC Shelf 3.94" Depth for 10" Server Rack & Network Cabinet'
[Operating Systems]: #
[ArduinoISP]: https://docs.arduino.cc/built-in-examples/arduino-isp/ArduinoISP
[Badger OS]: https://github.com/pimoroni/badger2040
[ESPHome]: https://esphome.io
[ESP-SDR]: https://espargos.net/espsdr
[Klipper Firmware]: https://www.klipper3d.org
[MainsailOS]: https://docs-os.mainsail.xyz
[Marlin Firmware]: https://marlinfw.org
[MicroPython]: https://micropython.org
[Nevermore Controller]: https://github.com/SanaaHamel/nevermore-controller
[pi-topOS - Bullseye]: https://www.pi-top.com/resources/download-os
[PicoADK Firmware]: https://github.com/DatanoiseTV/PicoADK-Firmware-Template
[PiPicoMacroKeys]: https://github.com/novaspirit/PiPicoMacroKeys
[Raspberry Pi OS Lite (64-bit) - Bookworm ClusterCTRL]: https://github.com/burtyb/clusterhat-image
[RetroPie]: https://retropie.org.uk
[Servo Test]: https://github.com/keyestudio/KS0198X-4DOF-Robot-Mechanical-Arm-Kit-for-Arduino-DIY/tree/master/02.Test%20Code%20for%20Servo
[Power]: #
[Anker PowerPort 5]: https://www.amazon.co.uk/dp/B00VTI8K9K 'Anker PowerPort 5 (40W 5-Port USB Charging Hub)'
[Anker PowerPort 6]: https://www.amazon.co.uk/dp/B00P933OJC 'Anker PowerPort 6 (60W 6-Port USB Charging Hub)'
[Mean Well RS-25-5 PSU]: https://www.meanwell.co.uk/power-supplies/enclosed-power-supplies/rs-25-series 'MEAN WELL RS-25 Series'
[Official Raspberry Pi 4 Power Supply]: https://www.raspberrypi.com/products/type-c-power-supply 'Raspberry Pi 15W USB-C Power Supply'
[Official Raspberry Pi 5 Power Supply]: https://www.raspberrypi.com/products/27w-power-supply 'Raspberry Pi 27W USB-C Power Supply'
