import { performance } from 'node:perf_hooks';
import OccupantService from '../../mobile_app/src/services/OccupantService.js';
import { EVACUATION_PROTOCOLS } from '../../mobile_app/src/constants/protocols.js';

function stats(arr) {
  const n = arr.length;
  const mean = arr.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(arr.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1));
  return {
    n,
    min: Math.min(...arr).toFixed(4),
    max: Math.max(...arr).toFixed(4),
    mean: mean.toFixed(4),
    sd: sd.toFixed(4),
  };
}

// 10 trials of Check-in Roster (OccupantService)
const checkinMs = [];
const checkinResults = [];
for (let i = 1; i <= 10; i++) {
  OccupantService.resetAll();
  const t0 = performance.now();
  let ok = true;
  if (i <= 4) {
    OccupantService.markSelfSafe(true);
    OccupantService.toggleSafe('device_2');
    const safeCount = OccupantService.occupants.filter((o) => o.isSafe).length;
    ok = safeCount === 2 && OccupantService.occupants.find((o) => o.isSelf).isSafe === true;
  } else if (i <= 7) {
    OccupantService.addOccupant(`Tester_${i}`, 'manual');
    OccupantService.markAllSafe();
    ok = OccupantService.occupants.every((o) => o.isSafe && o.checkInTime);
  } else {
    OccupantService.simulatePeerJoin(`PeerPhone_${i}`, 'Wi-Fi Peer');
    OccupantService.markAllSafe();
    ok =
      OccupantService.occupants.every((o) => o.isSafe) &&
      OccupantService.networkGroup.connectedPhonesCount >= 3;
  }
  const dt = performance.now() - t0;
  checkinMs.push(dt);
  checkinResults.push({ trial: i, pass: ok, ms: dt.toFixed(4) });
}

// 10 trials of Hydrogen (H2) Evacuation Protocol lookup & validation
const h2Ms = [];
const h2Results = [];
for (let i = 1; i <= 10; i++) {
  const t0 = performance.now();
  const proto = EVACUATION_PROTOCOLS['HYDROGEN'];
  const ok = Boolean(
    proto &&
      proto.severity === 'CRITICAL' &&
      Array.isArray(proto.rules) &&
      proto.rules.length === 3 &&
      proto.voiceText.toLowerCase().includes('hydrogen')
  );
  const dt = performance.now() - t0;
  h2Ms.push(dt);
  h2Results.push({ trial: i, pass: ok, ms: dt.toFixed(4) });
}

console.log('Check-in Roster (OccupantService.js) Trials:', checkinResults);
console.log('Check-in Summary (ms):', stats(checkinMs));
console.log('H2 Protocol (protocols.js) Trials:', h2Results);
console.log('H2 Summary (ms):', stats(h2Ms));
