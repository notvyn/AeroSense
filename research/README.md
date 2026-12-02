# AeroSense Research Datasets and Experimental Records

## 1. Research Overview

**AeroSense** is a stationary, ceiling-mountable Internet of Things (IoT) multi-gas monitoring and evacuation-support prototype developed for an academic research project (`PHYS 111 – Calculus-Based Physics`, Batangas State University). The system pairs an ESP32-WROOM-32 microcontroller and three metal-oxide semiconductor gas sensors—MQ-2 (flammable gas/LPG), MQ-7 (carbon monoxide, CO), and MQ-8 (hydrogen, $\text{H}_2$)—with an active local buzzer and an offline-first React Native (Expo) mobile application operating over a local Wi-Fi network.

## 2. Purpose

This directory serves as supplementary documentation for the AeroSense research manuscript. It provides accessible, verifiable raw experimental records supporting **Chapter IV** without requiring the full multi-hundred-line serial logs and trial sheets to be reproduced in the printed document.

## 3. Dataset Inventory

| Dataset | Description | Number of observations or trials | Related manuscript tables | Download link |
| :--- | :--- | :--- | :--- | :--- |
| **Room Monitoring and Matchstick Tests** | Clean-air ambient room monitoring (`13:33:12.970–13:34:05.241`) and matchstick exposure peak sequence (`13:37:13.119–13:37:29.305`) | 35 observations (26 ambient room + 9 matchstick) | Table 4.1, Table 4.2 | [`AeroSense_Room_and_Matchstick_Tests.docx`](./test-data/AeroSense_Room_and_Matchstick_Tests.docx) |
| **Lighter Test** | Evening serial log (`21:30:43.923–21:37:41.944`, source lines `1–226`) recording butane lighter plume response, ADC ceiling behavior, and early restarts | 194 observations | Table 4.3, Table 4.5, Table 4.6 | [`AeroSense_Lighter_Test.xlsx`](./test-data/AeroSense_Lighter_Test.xlsx) |
| **Tissue-Paper Test** | Evening serial log (`21:37:43.948–21:47:26.434`, source lines `227–536`) recording post-lighter carryover, brownout/offline fallback, and burning tissue plume | 276 observations *(plus 194 preceding lighter records in the source sheet, not double-counted)* | Table 4.4, Table 4.5, Table 4.6 | [`AeroSense_Tissue_Paper_Test.xlsx`](./test-data/AeroSense_Tissue_Paper_Test.xlsx) |
| **Mobile Application Testing** | On-device UI timing trials for alert-display delay, Philippine emergency hotlines (`911`, `143`), and evacuation directives (`LPG`, `CO`) | 60 trials (20 display delay + 10 × `911` + 10 × `143` + 10 × `LPG` + 10 × `CO`) | Table 4.7, Table 4.8, Table 4.9 | [`AeroSense_Mobile_App_Testing.docx`](./test-data/AeroSense_Mobile_App_Testing.docx) |

**Total distinct sensor observations:** `26 + 9 + 194 + 276 = 505` observations (`470` in the continuous evening session).

## 4. Manuscript Correspondence

The uploaded datasets map to the Chapter IV manuscript tables as follows:

- **Table 4.1: Ambient room-monitoring readings** — Derived from the 26 clean-air baseline observations (`13:33:12.970–13:34:05.241`) in [`AeroSense_Room_and_Matchstick_Tests.docx`](./test-data/AeroSense_Room_and_Matchstick_Tests.docx).
- **Table 4.2: Matchstick-test readings** — Derived from the 9 matchstick peak-sequence observations (`13:37:13.119–13:37:29.305`) in [`AeroSense_Room_and_Matchstick_Tests.docx`](./test-data/AeroSense_Room_and_Matchstick_Tests.docx).
- **Table 4.3: Lighter-test readings** — Derived from the 194 observations (`source lines 1–226`) in [`AeroSense_Lighter_Test.xlsx`](./test-data/AeroSense_Lighter_Test.xlsx).
- **Table 4.4: Tissue-paper-test readings** — Derived from the 276 observations (`source lines 227–536`) in [`AeroSense_Tissue_Paper_Test.xlsx`](./test-data/AeroSense_Tissue_Paper_Test.xlsx).
- **Table 4.5: Observed alert states** — Derived from alert-state distributions across [`AeroSense_Lighter_Test.xlsx`](./test-data/AeroSense_Lighter_Test.xlsx) and [`AeroSense_Tissue_Paper_Test.xlsx`](./test-data/AeroSense_Tissue_Paper_Test.xlsx) (excluding the 20 boot warm-up lockout readings from threshold correspondence).
- **Table 4.6: Reset and startup events** — Derived from the four restart/boot blocks retained in the original serial logs of [`AeroSense_Lighter_Test.xlsx`](./test-data/AeroSense_Lighter_Test.xlsx) and [`AeroSense_Tissue_Paper_Test.xlsx`](./test-data/AeroSense_Tissue_Paper_Test.xlsx) (`21:32:42.568`, `21:35:18.659`, `21:43:20.553`, and `21:44:43.023`).
- **Table 4.7: Alert-display delays** — Derived from the 20 display-delay trials (`1.10–1.90 s`, `M = 1.480 s`) in [`AeroSense_Mobile_App_Testing.docx`](./test-data/AeroSense_Mobile_App_Testing.docx).
- **Table 4.8: Emergency hotline access trials** — Derived from the 10 `911` trials and 10 `143` trials in [`AeroSense_Mobile_App_Testing.docx`](./test-data/AeroSense_Mobile_App_Testing.docx).
- **Table 4.9: Evacuation-directive trials** — Derived from the 10 `LPG` directive trials and 10 `CO` directive trials in [`AeroSense_Mobile_App_Testing.docx`](./test-data/AeroSense_Mobile_App_Testing.docx).

## 5. Data Interpretation Notes

- Sensor readings are firmware-reported parts-per-million (`ppm`) values computed from the ESP32 ADC1 voltage conversion.
- `WARNING` in the firmware and serial logs corresponds to the **Advisory** alert state in the manuscript and mobile application interface.
- The evening session contains **470 distinct observations** (`194` lighter-test readings + `276` tissue-paper-test readings); preceding lighter-test records retained inside the tissue-paper workbook for continuity are not counted twice.
- The first five readings following each of the four startup events (`20` readings total) were excluded **only** from threshold correspondence analysis because of the firmware's 10-second boot warm-up lockout (`WARMUP_DURATION_MS = 10000`).
- All original observations, timestamps, restart messages, and source line numbers remain intact in the source records under [`test-data/`](./test-data/).
- The datasets document prototype performance under the recorded indoor bench-testing conditions and do not represent certified laboratory gas-cylinder calibration.

## Supplementary Software Verification

Automated service-layer verification scripts and results for the **Hydrogen ($\text{H}_2$) evacuation directive** and **Check-in for Safety** roster are organized separately in [`software-verification/`](./software-verification/README.md) to distinguish post-experiment software verification from the original experimental records.
