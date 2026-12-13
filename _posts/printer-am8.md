---
title: AM8 Switchwire
heading: Upgrading the Anet A8 to an AM8 Switchwire
date: 2022-05-28
lastmod: 2026-12-13T18:48:43.606Z
author: Mike Thomas
description: The AM8 is a drop in replacement for the frame on the Anet A8. However I will be upgrading to a metal frame with CoreXZ kinematics using the AM8 Switchwire mod.
preview: /assets/blog/printer-am8/printer-am8-hero.jpg
slug: /projects/printer-am8
related:
  - /projects/printer-hypercube
  - /projects/enraged-rabbit-carrot-feeder-1.1
  - /projects/voron-afterburner
draft: false
tags:
  - Anet A8
  - CoreXZ
categories:
  - 3D Printer
keywords:
  - AM8
---

# Table of contents

# Intro

The [AM8](https://www.thingiverse.com/thing:2263216) is a drop in replacement for the frame on the Anet A8.
I am currently planning to upgrade the flimsy acrylic to a sturdy metal frame with the aim to eventually upgrade to CoreXZ kinematics using the [AM8 Switchwire Mod](https://github.com/maximilian-foerg/AM8-Switchwire-Mod).

[AM8]: https://www.thingiverse.com/thing:2263216
[AM8 Files]: https://www.thingiverse.com/thing:2263216/files

# Sourcing Parts

## Fasteners

| Item               | Quantity | Received | Notes                                                                                    |
| ------------------ | -------: | -------: | ---------------------------------------------------------------------------------------- |
| M2 nuts            |        6 |       50 |
| M2x10 SHCS         |        4 |      100 |
| M2x14 SHCS         |        2 |       50 |
| M3x12 SHCS         |        2 |        2 |
| M3x16 SHCS         |        1 |        1 |
| M3x25 BHCS         |        4 |       25 |
| M3x30 BHCS         |       23 |       25 |
| M3 0.5mm Spacer    |       18 |       40 | The AM8 BOM mentions 8 are needed for the original build                                 |
| M3 nuts            |        3 |        3 |
| M3 Threaded Insert |       15 |       28 |
| M5x10 BHCS         |       31 |       90 | The AM8 BOM mentions 93 are needed for the original build                                |
| M5x10 SHCS         |        8 |          | The AM8 BOM mentions they are needed for the Z-axis motor mounts, will replace with BHCS |
| M5x16 SHCS         |        6 |          | Not required. The AM8 BOM mentions they are needed for the rubber feet connections       |
| M5x30 BHCS         |        6 |        7 |
| M5 T-Nut           |       25 |       47 | The AM8 BOM mentions 110 are needed for the original build                               |

## Motion

| Item                              | Quantity | Received | Notes |
| --------------------------------- | -------: | -------: | ----- |
| F623-RS Bearing                   |       18 |       20 |
| GT2 16T Pulley (5mm ID 6mm W)     |        3 |        3 |
| GT2 Open Belt LL-2GT-6 (6mm wide) |       5m |       5m |
| LM8LUU Linear Bearing             |        2 |        2 |

## Electronics

The [AM8 Switchwire Mod](https://github.com/maximilian-foerg/AM8-Switchwire-Mod) docs suggest using a Bigtreetech SKR mini E3 V2 to control the printer.

It will be flashed with [Marlin](https://marlinfw.org) to start with but I may eventually upgrade to [Klipper Firmware](https://www.klipper3d.org) to unlock extra print speed.
The SKR mini E3 has 4 integrated stepper motors which will be enough to run the Switchwire mod's the 2 XZ stepper motors, the Y Stepper and the Extruder.

| Item                                 | Quantity | Received | Notes                                                                         |
| ------------------------------------ | -------: | -------: | ----------------------------------------------------------------------------- |
| 40x40x20 Centrifugal Fan (12V)       |        1 |        1 | Only required when upgrading to the Afterburner                               |
| 40x40x10 Axial Fan (12V)             |        1 |        1 | Only required when upgrading to the Afterburner                               |
| E3D V6 Bowden Hotend Kit (12V)       |        1 |          | Will use the Anet A8 Extruder to start                                        |
| Mini 12864 Display                   |        1 |        1 |
| NEMA17 Motor 17HS15-1504S1           |        3 |        3 |
| NEMA17 Motor 17HS08-1004S            |        1 |        1 |
| Omron TL-Q5MC2 - NPN Inductive Probe |        1 |        1 | Only required when upgrading to the Afterburner                               |
| SKR mini E3 V2                       |        1 |        1 |
| SKR 1.4                              |        1 |        1 | From the Anet A8 after [upgrading the electronics](printer-hardware-upgrades) |
| Raspberry Pi 3                       |        1 |        1 |

## Frame

Since upgrading to PrusaSlicer, I have pushed my printing speeds to the limit of what stock Anet A8 acrylic frame can cope with.
I have [stiffened the frame as much as I can with 3D printed upgrades](printer-printed-upgrades#frame-bracing) however, the frame really could do with a metal frame to print faster.

I had originally intended to migrate from the Anet A8's acrylic frame to a CoreXY [Hypercube](printer-hypercube) style printer but decided to build a complete [Voron 1.8](printer-voron-1.8) instead.

As [The Canuck Creator](https://www.youtube.com/channel/UCmV40QWkVeRs_nAvEOE_P-g) says 2 printers are 1 and 1 printer is none, therefore I would like to keep at least one working printer before heavilly modifing a working one.

During my research for the [Hypercube](printer-hypercube), I ruled out the AM8 due to the cost of the frame, however the frame I settled on was an [ALTRAX frame that I have imported from Poland](https://hobby-store.pl/en/frame-kits-for-3d-printers/altrax-anet-am8-3d-printer-frame.html) for £30.55 plus postage which I thought was resonable.

After purchasing the frame, I found a [project on Reddit](https://www.reddit.com/r/AnetA8/comments/rvt3zt) to convert the Anet A8 to a CoreXZ style printer similar to the [Voron Switchwire](https://vorondesign.com/voron_switchwire).

### :negative_squared_cross_mark: Main Frame

#### Assembly

##### Parts Needed

| Item                  | Quantity | Notes                                                   |
| --------------------- | -------: | ------------------------------------------------------- |
| M5 Post-install T-nut |        4 |
| M5x10 BHCS            |        4 |
| M5x16 BHCS            |       12 |
| Misumi HFS5-2040-340  |        2 | Side extrusions for the Y axis                          |
| Misumi HFS5-2040-313  |        3 | Front, back, and cross member at the top of the Z axis. |
| Misumi HFS5-2040-440  |        2 | Vertical Z extrusions                                   |

It is a good idea to build the frame on a flat surface. I will use a large pane of glass to endure the edges of the extrusions were completely square whilst tightening up the bolts of the blind joints.

### :negative_squared_cross_mark: Bed Extrusions

I purchased a job lot of random 3D printing related items on eBay which just happened to contain some 2020 extrusions that were the exact size required to add some linear rails to the AM8 frame.

I will use some of the 3D printed parts from the [MGN12 mod BLV Project](blvprojects.com/blv-mgn12-mod-3d-printer) to mount the buildplate on the linear rails instead of using linear rods from the Anet A8.

#### Assembly

##### Parts Needed

| Item                     | Quantity | Notes          |
| ------------------------ | -------: | -------------- |
| M5 Post-install T-nut    |        8 |
| M5x10 BHCS               |        8 |
| MGN12H Linear Rail 380mm |        2 | Medium Preload |
| MGN12H Block             |        2 | Medium Preload |
| Misumi HFS5-2020-340     |        2 |

### :negative_squared_cross_mark: Buildplate

I have purchased a one piece Aluminium support plate to replace the stock Anet A8 steel 3 piece design, mainly for aesthetics.

The plate I have purchased was from AliExpress and the hole spacing in the center of the plate is designed to mount on a linear rail and therefore has a spacing of 20mm x 20mm for MGN-12H or 20mm x 15mm for MGN-12C.

I have therefore needed to design a belt clamp to affix the belt to the bed as the hole spacing is different to the stock design.
You can download the clamp from my [3D Printing GitHub repository](https://github.com/mikepthomas/3dprinting/tree/main/Designs/Aluminium%20Bed%20Support%20Plate%20Belt%20Clamp).

When trying to fit the support plate the original frame, I found out that the bearing holders actually sit about 2mm further apart than the stock 3 piece plate. Therefore it did not fit the acrylic frame and will need to upgrade to the aluminium frame before fitting it.

#### Assembly

##### Parts Needed

| Item                        | Quantity | Notes |
| --------------------------- | -------: | ----- |
| Aluminium Bed Support Plate |        1 |

# Printing Parts

## BLV MGN12 Mod

Parts to mount the buildplate on MGN12 linear rails.

| Item                                                                   | Quantity | Material                     | Time | Size | Weight | Cost | Printed | Notes |
| ---------------------------------------------------------------------- | -------: | ---------------------------- | ---: | ---: | -----: | ---: | :-----: | ----- |
| [Adapter_back_left](https://www.thingiverse.com/thing:2567757/files)   |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   |
| [Adapter_back_right](https://www.thingiverse.com/thing:2567757/files)  |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   |
| [Adapter_front_left](https://www.thingiverse.com/thing:2567757/files)  |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   |
| [Adapter_front_right](https://www.thingiverse.com/thing:2567757/files) |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   |

## Original AM8 Parts

The AM8 thingyverse page provides [a nice build guide with the order of assembly](https://cdn.thingiverse.com/assets/18/96/c9/fc/38/Build_Guide.pdf).

These parts are to convert to more standard Anet A8 kinematics and are mainly remixes for the original AM8. I will start by printing these parts to quicky upgrade from the acrylic frame and then will eventually upgrade the X and Z axis with the Switchwire mod.

### Bottom Frame

| Item                                                                | Quantity | Material                     |  Time |  Size | Weight |  Cost |      Printed       | Notes                                                       |
| ------------------------------------------------------------------- | -------: | ---------------------------- | ----: | ----: | -----: | ----: | :----------------: | ----------------------------------------------------------- |
| ~[Bottom_Corner_Plate][AM8 Files]~                                  |      ~4~ | [Ziro PLA (Yellow)]          | 1h05m | 3.15m |  9.40g | £0.17 | :heavy_check_mark: | Not required as replaced with [Metal Corner Angle Brackets] |
| ~[Bottom_Tee_Plate][AM8 Files]~                                     |      ~2~ | [Ziro PLA (Yellow)]          | 1h38m | 4.92m | 14.69g | £0.26 | :heavy_check_mark: | Not required as replaced with [Metal Corner Angle Brackets] |
| [Z_Corner_Bracket](https://www.thingiverse.com/thing:2577774/files) |        2 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [mariob92]                               |

[Metal Corner Angle Brackets]: https://www.aliexpress.com/item/4000293781229.html

### Top Frame

| Item                                                            | Quantity | Material                     |  Time |  Size | Weight |  Cost |      Printed       | Notes                                       |
| --------------------------------------------------------------- | -------: | ---------------------------- | ----: | ----: | -----: | ----: | :----------------: | ------------------------------------------- |
| [back_-_left](https://www.thingiverse.com/thing:2855523/files)  |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [penkerton]              |
| [back_-_right](https://www.thingiverse.com/thing:2855523/files) |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [penkerton]              |
| [top_-_left](https://www.thingiverse.com/thing:2855523/files)   |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [penkerton]              |
| [top_-_right](https://www.thingiverse.com/thing:2855523/files)  |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [penkerton]              |
| ~[Top_Corner_plate][AM8 Files]~                                 |      ~2~ | [Ziro PLA (Yellow)]          | 2h05m | 6.52m | 19.45g | £0.35 | :heavy_check_mark: | Will replace with `penkerton` version above |

### X Axis

| Item                                                             | Quantity | Material                     | Time | Size | Weight | Cost | Printed | Notes                           |
| ---------------------------------------------------------------- | -------: | ---------------------------- | ---: | ---: | -----: | ---: | :-----: | ------------------------------- |
| [X_Idler_Left](https://www.thingiverse.com/thing:1919544/files)  |        1 | [Ziro PLA (Yellow)]          |      |      |        |      |   :x:   | This is a remix by [Leo_N]      |
| [X_Idler_Right](https://www.thingiverse.com/thing:1919544/files) |        1 | [Ziro PLA (Yellow)]          |      |      |        |      |   :x:   | This is a remix by [Leo_N]      |
| [xchain_a](https://www.printables.com/model/165993/files)        |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [StarGate01] |
| [xchain_b](https://www.printables.com/model/165993/files)        |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [StarGate01] |
| [xchain_clamp](https://www.printables.com/model/165993/files)    |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [StarGate01] |

### Y Axis

| Item                                                                    | Quantity | Material                     |  Time |  Size | Weight |  Cost |      Printed       | Notes                                            |
| ----------------------------------------------------------------------- | -------: | ---------------------------- | ----: | ----: | -----: | ----: | :----------------: | ------------------------------------------------ |
| ~[Y_Belt_Block][AM8 Files]~                                             |      ~1~ | [Ziro PLA (Yellow)]          |   47m | 2.31m |  6.89g | £0.12 | :heavy_check_mark: | Will replace with `Blocki_Austria` version below |
| [Y_Belt_Block](https://www.thingiverse.com/thing:2342054/files)         |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [Blocki_Austria]              |
| ~[Y_Belt_Tensioner][AM8 Files]~                                         |      ~1~ | [Ziro PLA (Yellow)]          |   52m | 1.48m |  4.41g | £0.08 | :heavy_check_mark: | Will replace with `Blocki_Austria` version below |
| [Y_Belt_Tensioner](https://www.thingiverse.com/thing:2342054/files)     |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [Blocki_Austria]              |
| ~[Y_Motor_Mount][AM8 Files]~                                            |      ~1~ | [Ziro PLA (Yellow)]          | 2h47m | 8.76m | 26.11g | £0.47 | :heavy_check_mark: | Will replace with `GrkMangas` version below      |
| [Y_Motor_Mount](https://www.thingiverse.com/thing:2657605/files)        |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [GrkMangas]                   |
| ~[Y_Rod_Holder][AM8 Files]~                                             |      ~3~ | [Ziro PLA (Yellow)]          |   51m | 2.49m |  7.44g | £0.13 | :heavy_check_mark: | Will replace with `3DHEIJ` version below         |
| ~[Y_Rod_Holder_With_End-Stop][AM8 Files]~                               |      ~1~ | [Ziro PLA (Yellow)]          | 1h12m | 3.57m | 10.65g | £0.19 | :heavy_check_mark: | Will replace with `3DHEIJ` version below         |
| [Z_Shaft_Clamp_EDH_V2](https://www.thingiverse.com/thing:1812784/files) |        4 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a Hypercube part by [3DHEIJ]             |
| [ychain_a](https://www.printables.com/model/165993/files)               |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [StarGate01]                  |
| [ychain_b](https://www.printables.com/model/165993/files)               |        1 | [PrimaValue ABS (Dark Grey)] |       |       |        |       |        :x:         | This is a remix by [StarGate01]                  |

### Z Axis

| Item                                                                               | Quantity | Material                     |  Time |   Size | Weight |  Cost |      Printed       | Notes                                        |
| ---------------------------------------------------------------------------------- | -------: | ---------------------------- | ----: | -----: | -----: | ----: | :----------------: | -------------------------------------------- |
| ~[Z_Endstop][AM8 Files]~                                                           |      ~1~ | [Ziro PLA (Yellow)]          |   41m |  1.64m |  4.88g | £0.09 | :heavy_check_mark: | Not required when using BLTouch              |
| ~[Z_Motor_Mount_Left][AM8 Files]~                                                  |      ~1~ | [Ziro PLA (Yellow)]          | 3h48m | 13.50m | 40.28g | £0.72 | :heavy_check_mark: | Will replace with `xXChrissXx` version below |
| [Z_Motor_Mount_Left](https://www.thingiverse.com/thing:2984668/files)              |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [xXChrissXx]              |
| ~[Z_Motor_Mount_Right][AM8 Files]~                                                 |      ~1~ | [Ziro PLA (Yellow)]          | 3h49m | 13.50m | 40.25g | £0.72 | :heavy_check_mark: | Will replace with `xXChrissXx` version below |
| [Z_Motor_Mount_Right](https://www.thingiverse.com/thing:2984668/files)             |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [xXChrissXx]              |
| ~[Z_Rod_Holder_Left][AM8 Files]~                                                   |      ~1~ | [Ziro PLA (Yellow)]          | 2h05m |  6.54m | 19.49g | £0.35 | :heavy_check_mark: | Will replace with `GrkMangas` version below  |
| ~[Z_Rod_Holder_Right][AM8 Files]~                                                  |      ~1~ | [Ziro PLA (Yellow)]          | 2h04m |  6.52m | 19.43g | £0.35 | :heavy_check_mark: | Will replace with `GrkMangas` version below  |
| [Z_Rod_Holder_with_Bearing_Left](https://www.thingiverse.com/thing:2657605/files)  |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [GrkMangas]               |
| [Z_Rod_Holder_with_Bearing_Right](https://www.thingiverse.com/thing:2657605/files) |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [GrkMangas]               |

### Electronics Housing

These are for the original Anet A8 Power Supply and Mainboard.

| Item                                                                   | Quantity | Material                     |  Time |   Size | Weight |  Cost |      Printed       | Notes                                               |
| ---------------------------------------------------------------------- | -------: | ---------------------------- | ----: | -----: | -----: | ----: | :----------------: | --------------------------------------------------- |
| ~[Anet_Board_Mount__With_Fan][AM8 Files]~                              |      ~1~ | [Ziro PLA (Yellow)]          |       |        |        |       |        :x:         | Not required, printing No Fan version               |
| ~[Anet_Board_Mount_No_Fan][AM8 Files]~                                 |      ~1~ | [Ziro PLA (Yellow)]          | 2h40m |  8.93m | 26.63g | £0.48 | :heavy_check_mark: | Will replace with matching electronics mounts below |
| [Dual_Mosfet_Holder](https://www.thingiverse.com/thing:4635678/files)  |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [CAVE_news]                      |
| [Main_Board](https://www.thingiverse.com/thing:2406117/files)          |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [zadthebad]                      |
| [Main_Board_Cover](https://www.thingiverse.com/thing:2861394/files)    |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [AngelKing86]                    |
| [Main_Board_FanGrill](https://www.thingiverse.com/thing:2861394/files) |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [AngelKing86]                    |
| [Mosfet_Board_cover](https://www.thingiverse.com/thing:2406117/files)  |        2 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [zadthebad]                      |
| [PSU_Mount][AM8 Files]                                                 |        1 | [Ziro PLA (Yellow)]          | 5h09m | 17.68m | 52.73g | £0.95 | :heavy_check_mark: |
| [Raspberry_Pi_Holder](https://www.thingiverse.com/thing:2901269/files) |        1 | [PrimaValue ABS (Dark Grey)] |       |        |        |       |        :x:         | This is a remix by [nowkillkennys]                  |

These are for upgraded PSU and SKR 1.4 Mainboard

| Item                                                                                     | Quantity | Material                     | Time | Size | Weight | Cost | Printed | Notes                        |
| ---------------------------------------------------------------------------------------- | -------: | ---------------------------- | ---: | ---: | -----: | ---: | :-----: | ---------------------------- |
| [PSU_Mount](https://www.thingiverse.com/thing:2430529/files)                             |        2 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [dziliak] |
| [skr_1.4_mount](https://www.printables.com/model/349157-skr-14-turbo-2020-bracket/files) |        2 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [adp97]   |

### LCD Mount

These are for the original screen from an Anet A8.

| Item                         | Quantity | Material            |  Time |   Size | Weight |  Cost |      Printed       | Notes |
| ---------------------------- | -------: | ------------------- | ----: | -----: | -----: | ----: | :----------------: | ----- |
| [LCD_Base_Left][AM8 Files]   |        1 | [Ziro PLA (Yellow)] | 1h08m |  3.29m |  9.82g | £0.18 | :heavy_check_mark: |
| [LCD_Base_Right][AM8 Files]  |        1 | [Ziro PLA (Yellow)] | 1h08m |  3.29m |  9.81g | £0.18 | :heavy_check_mark: |
| [LCD_Case_Top_V2][AM8 Files] |        1 | [Ziro PLA (Yellow)] | 3h45m | 12.00m | 35.79g | £0.64 | :heavy_check_mark: |

These are for the upgraded screen from an Anet A6.

| Item                                                               | Quantity | Material            | Time | Size | Weight | Cost | Printed | Notes                                      |
| ------------------------------------------------------------------ | -------: | ------------------- | ---: | ---: | -----: | ---: | :-----: | ------------------------------------------ |
| [LCD_Base_Left](https://www.thingiverse.com/thing:3116968/files)   |        1 | [Ziro PLA (Yellow)] |      |      |        |      |   :x:   | This is a remix by [bcreigh]               |
| [LCD_Base_Right](https://www.thingiverse.com/thing:3116968/files)  |        1 | [Ziro PLA (Yellow)] |      |      |        |      |   :x:   | This is a remix by [bcreigh]               |
| [LCD_Cover_Back](https://www.thingiverse.com/thing:4943812/files)  |        1 | [Ziro PLA (Yellow)] |      |      |        |      |   :x:   | This is a remix by [eat_sleep_make_repeat] |
| [LCD_Cover_Front](https://www.thingiverse.com/thing:4943812/files) |        1 | [Ziro PLA (Yellow)] |      |      |        |      |   :x:   | This is a remix by [eat_sleep_make_repeat] |
| [LCD_Cover_SD](https://www.thingiverse.com/thing:4943812/files)    |        1 | [Ziro PLA (Yellow)] |      |      |        |      |   :x:   | This is a remix by [eat_sleep_make_repeat] |
| [LCD_Cover_USB](https://www.thingiverse.com/thing:4943812/files)   |        1 | [Ziro PLA (Yellow)] |      |      |        |      |   :x:   | This is a remix by [eat_sleep_make_repeat] |

These are for a 12864 Full Graphic Smart Display.

| Item                                                                        | Quantity | Material                     | Time | Size | Weight | Cost | Printed | Notes                         |
| --------------------------------------------------------------------------- | -------: | ---------------------------- | ---: | ---: | -----: | ---: | :-----: | ----------------------------- |
| [Side_Mount_Back_Plate_V6](https://www.thingiverse.com/thing:4230727/files) |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [Jsschlat] |
| [Side_Mount_Body_V6](https://www.thingiverse.com/thing:4230727/files)       |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [Jsschlat] |
| [Side_Mount_Button_V5](https://www.thingiverse.com/thing:4230727/files)     |        1 | [PrimaValue PLA (Red)]       |      |      |        |      |   :x:   | This is a remix by [Jsschlat] |

### Extras

| Item                                                                            | Quantity | Material                     | Time | Size | Weight | Cost | Printed | Notes                              |
| ------------------------------------------------------------------------------- | -------: | ---------------------------- | ---: | ---: | -----: | ---: | :-----: | ---------------------------------- |
| [end_cover](https://www.printables.com/model/437714/files)                      |        2 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [Tiago Jesus]   |
| [front_right_corner_with_logo](https://www.thingiverse.com/thing:2449095/files) |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [jaseatwey]     |
| [LED_Strip_Clip](https://www.thingiverse.com/thing:2797157/files)               |        2 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [AUREL_14]      |
| [LED_Strip_Holder](https://www.thingiverse.com/thing:2797157/files)             |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [AUREL_14]      |
| [Power_Supply_Cover](https://www.thingiverse.com/thing:2744900/files)           |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [thorinair]     |
| [t_slot_cover](https://www.thingiverse.com/thing:2449095/files)                 |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [jaseatwey]     |
| [TL_Smoother_mount](https://www.thingiverse.com/thing:3194074/files)            |        5 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [Doublehelix88] |
| [Tool_Caddy](https://www.thingiverse.com/thing:2441957/files)                   |        2 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [kayOs]         |
| [Tool_Holder](https://www.thingiverse.com/thing:2764362/files)                  |        1 | [PrimaValue ABS (Dark Grey)] |      |      |        |      |   :x:   | This is a remix by [zimonkaizoku]  |

## AM8 Switchwire

I have chosen Blue as the accent colour to match the printed parts that I inherited when I purchased an already built [Enraged Rabbit Carrot Feeder](/projects/enraged-rabbit-carrot-feeder-1.1) which will be rebuilt into a 6 channel so that it will fit on the top of this printer.

### Accessories

I will probably skip printing the TPU feet and use [right angle M6 threaded hole brackets](https://www.aliexpress.com/item/1005001608610023.html) to mount some rubber compressor feet that are used on the original Switchwire.

| Item                                                                                                                                                                | Quantity | Material            | Time | Size | Weight | Cost | Printed | Notes                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------: | ------------------- | ---: | ---: | -----: | ---: | :-----: | ------------------------------------------------------ |
| [2020 Cable Clip](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Accessories/2020%20Cable%20Clip.stl)                                        |        ? | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Foot Left](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Accessories/Foot%20Left%202x.stl)                                                 |        2 | [Ziro TPU (Black)]  |      |      |        |      |   :x:   | Not required if using Switchwire compressor feet       |
| [Foot Right](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Accessories/Foot%20Right%202x.stl)                                               |        2 | [Ziro TPU (Black)]  |      |      |        |      |   :x:   | Not required if using Switchwire compressor feet       |
| [Lightweight LM8UU Bearing Block](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Accessories/Lightweight%20LM8UU%20Bearing%20Block%207x.stl) |        7 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   | Not required when using stock aluminium bearing blocks |
| [Printhead Cable Duct](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Accessories/Printhead%20Cable%20Duct.stl)                              |        1 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   |
| [LCD Controller Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Accessories/%5BA%5D%20LCD%20Controller%20Mount.stl)                    |        1 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   |

### Electronics

| Item                                                                                                                                                  | Quantity | Material            | Printed | Notes                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------: | ------------------- | :-----: | ------------------------------------------------------------------------------------------------------------ |
| [MeanWell LRS-350-24 Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Electronics/MeanWell%20LRS-350-24%20Mount%202x.stl) |        2 | [eSun ABS+ (Black)] |   :x:   | Version for Meanwell LRS-320-24, will probably use [stock AM8 version](printer-am8#electronics-housing)      |
| [skr_pico_mount_v2](https://www.printables.com/model/244991-ender-3-skr-pico-mount-for-voron-switchwire-conver/files)                                 |        2 | [eSun ABS+ (Black)] |   :x:   | This is a remix by [thomasfjen](https://www.printables.com/social/222021-thomasfjen), 1 for Pico & 1 for RPi |

### XZ Axis

| Item                                                                                                                                                                           | Quantity | Material            | Time | Size | Weight | Cost | Printed | Notes |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------: | ------------------- | ---: | ---: | -----: | ---: | :-----: | ----- |
| [XZ Idler Pulley Mount Left A](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/XZ%20Idler%20Pulley%20Mount%20Left%20A.stl)                     |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Idler Pulley Mount Right A](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/XZ%20Idler%20Pulley%20Mount%20Right%20A.stl)                   |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Joint Left A](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/XZ%20Joint%20Left%20A.stl)                                                   |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Joint Left B with Z Endstop Screw](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/XZ%20Joint%20Left%20B%20with%20Z%20Endstop%20Screw.stl) |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Joint Right A](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/XZ%20Joint%20Right%20A.stl)                                                 |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Joint Right B](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/XZ%20Joint%20Right%20B.stl)                                                 |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Motor Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/X_Z%20Motor%20Mount%202x.stl)                                                 |        2 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Z Rod Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Z%20Rod%20Mount%204x.stl)                                                        |        4 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [XZ Idler Pulley Mount Left B](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/%5BA%5D%20XZ%20Idler%20Pulley%20Mount%20Left%20B.stl)           |        1 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   |
| [XZ Idler Pulley Mount Right B](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/%5BA%5D%20XZ%20Idler%20Pulley%20Mount%20Right%20B.stl)         |        1 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   |
| [Z Endstop Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/%5BA%5D%20Z%20Endstop%20Mount.stl)                                           |        1 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   |

#### Printhead

##### Anet A8

| Item                                                                                                                                                              | Quantity | Material            | Time | Size | Weight | Cost | Printed | Notes        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------: | ------------------- | ---: | ---: | -----: | ---: | :-----: | ------------ |
| [Belt Clamp Body](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/Anet%20A8/Belt%20Clamp%20Body.stl)                   |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Belt Clamp Lid](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/Anet%20A8/Belt%20Clamp%20Lid%202x.stl)                |        2 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [X Rod Mount](<https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/Anet%20A8/%5BA%5D%20X%20Rod%20Mount%20(45mm)%202x.stl>) |        2 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   | 45mm version |

##### Voron Afterburner

| Item                                                                                                                                                                                        | Quantity | Material            | Time | Size | Weight | Cost | Printed | Notes        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------: | ------------------- | ---: | ---: | -----: | ---: | :-----: | ------------ |
| [Belt Clamp Body](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/VORON%20Afterburner/Belt%20Clamp%20Body.stl)                                   |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Belt Clamp Lid](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/VORON%20Afterburner/Belt%20Clamp%20Lid%202x.stl)                                |        2 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [PL-08N Probe Bracket](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/VORON%20Afterburner/PL-08N%20Probe%20Bracket%201x.stl)                    |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [VORON Afterburner Adapter Left](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/VORON%20Afterburner/VORON%20Afterburner%20Adapter%20Left.stl)   |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [VORON Afterburner Adapter Right](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/VORON%20Afterburner/VORON%20Afterburner%20Adapter%20Right.stl) |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [X Rod Mount](<https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/XZ%20Axis/Printheads/VORON%20Afterburner/%5BA%5D%20X%20Rod%20Mount%20(40mm)%202x.stl>)                 |        2 | [eSun ABS+ (Blue)]  |      |      |        |      |   :x:   | 40mm version |

### Y Axis

| Item                                                                                                                                            | Quantity | Material            | Time | Size | Weight | Cost | Printed | Notes |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | -------: | ------------------- | ---: | ---: | -----: | ---: | :-----: | ----- |
| [Belt Clamp](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Y%20Axis/Belt%20Clamp.stl)                                   |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Y Idler Pulley Mount A](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Y%20Axis/Y%20Idler%20Pulley%20Mount%20A.stl)     |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Y Idler Pulley Mount B](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Y%20Axis/Y%20Idler%20Pulley%20Mount%20B.stl)     |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Y Motor Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Y%20Axis/Y%20Motor%20Mount.stl)                           |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Y Rod Mount](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Y%20Axis/Y%20Rod%20Mount%203x.stl)                          |        3 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |
| [Y Rod Mount with Endstop](https://github.com/maximilian-foerg/AM8-Switchwire-Mod/blob/main/STLs/Y%20Axis/Y%20Rod%20Mount%20with%20Endstop.stl) |        1 | [eSun ABS+ (Black)] |      |      |        |      |   :x:   |

[Filament]: #
[eSun ABS+ (Black)]: printer-filament#esun-abs-black
[eSun ABS+ (Blue)]: printer-filament#esun-abs-blue
[PrimaValue ABS (Dark Grey)]: printer-filament#primavalue-abs-dark-grey
[PrimaValue PLA (Red)]: printer-filament#primavalue-pla-red
[Ziro TPU (Black)]: printer-filament#ziro-tpu-black
[Ziro PLA (Yellow)]: printer-filament#ziro-pla-yellow
[Printables]: #
[adp97]: https://www.printables.com/@adp97
[StarGate01]: https://www.printables.com/@StarGate01_244735
[Tiago Jesus]: https://www.printables.com/@trajesus
[Thingyverse]: #
[3DHEIJ]: https://www.thingiverse.com/3dheij
[AngelKing86]: https://www.thingiverse.com/AngelKing86
[AUREL_14]: https://www.thingiverse.com/AUREL_14
[bcreigh]: https://www.thingiverse.com/bcreigh
[Blocki_Austria]: https://www.thingiverse.com/Blocki_Austria
[CAVE_news]: https://www.thingiverse.com/CAVE_news
[Doublehelix88]: https://www.thingiverse.com/Doublehelix88
[dziliak]: https://www.thingiverse.com/dziliak
[eat_sleep_make_repeat]: https://www.thingiverse.com/eat_sleep_make_repeat
[GrkMangas]: https://www.thingiverse.com/GrkMangas
[jaseatwey]: https://www.thingiverse.com/jaseatwey
[Jsschlat]: https://www.thingiverse.com/Jsschlat
[kayOs]: https://www.thingiverse.com/kayOs
[Leo_N]: https://www.thingiverse.com/Leo_N
[mariob92]: https://www.thingiverse.com/mariob92
[nowkillkennys]: https://www.thingiverse.com/nowkillkennys
[penkerton]: https://www.thingiverse.com/penkerton
[thorinair]: https://www.thingiverse.com/thorinair
[xXChrissXx]: https://www.thingiverse.com/xXChrissXx
[zadthebad]: https://www.thingiverse.com/zadthebad
[zimonkaizoku]: https://www.thingiverse.com/zimonkaizoku
