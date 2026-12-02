# AeroSense Supplementary Software Verification

This directory contains **post-experiment automated software verification** for mobile application modules that were not covered by physical smartphone stopwatch trials in the original bench dataset (`../test-data/AeroSense_Mobile_App_Testing.docx`).

> **Distinction from Original Experimental Data:** The trials documented here are **automated JavaScript service-layer execution checks** run in Node.js directly against the production mobile application modules. They are kept separate from `../test-data/` so that original bench observations and subsequent software verification remain clearly distinguished.

## Verified Modules

1. **Hydrogen ($\text{H}_2$) Evacuation Directive** ([`../../mobile_app/src/constants/protocols.js`](../../mobile_app/src/constants/protocols.js))
   - Verifies that `EVACUATION_PROTOCOLS['HYDROGEN']` resolves with `severity === 'CRITICAL'`, three actionable safety rules, and voice-alert text.
2. **Check-in for Safety Roster** ([`../../mobile_app/src/services/OccupantService.js`](../../mobile_app/src/services/OccupantService.js))
   - Verifies single-device occupant state transitions (`markSelfSafe`, `toggleSafe`, `addOccupant`, `simulatePeerJoin`, `markAllSafe`, and `resetAll`) across 10 trials.
   - Note: `OccupantService.js` manages local single-device roster state; multi-phone LAN peer synchronization is outside the current implementation scope.

## Verification Script & Reproduction

Run from the repository root using Node.js (`v20+` / `v24.x`):

```bash
node research/software-verification/test_app_features.mjs
```

- Script: [`test_app_features.mjs`](./test_app_features.mjs)

## Latest Verification Run Summary (`n = 10` per feature)

| Feature / Module | Trials (`n`) | Pass Rate | Min (ms) | Max (ms) | Mean (ms) | SD (ms) | Scope |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Hydrogen ($\text{H}_2$) Evacuation Protocol** (`protocols.js`) | 10 | 10/10 (100%) | 0.0003 | 0.0110 | 0.0018 | 0.0034 | Node.js service-layer lookup |
| **Check-in Roster** (`OccupantService.js`) | 10 | 10/10 (100%) | 0.0716 | 93.5871 | 9.4839 | 29.5509 | Node.js service-layer state transitions |

*Note: Trial 1 latency in `OccupantService.js` reflects first-call JIT compilation and locale timestamp formatting (`toLocaleTimeString`). Sub-millisecond execution times vary slightly across runs depending on host CPU load.*
