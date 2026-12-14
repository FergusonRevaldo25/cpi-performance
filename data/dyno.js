// DEMO DATA - replace with real dyno sheets before launch.
// To use real measured curves, add `points: [[rpm, stockKw, tunedKw], ...]` to a car.
export const dynoCars = [
  { id: "golf7", car: "VW Golf 7 GTI", engine: "2.0 TSI turbo petrol", tune: "Stage 1 ECU", from: 2000, a: 2300, b: 5300, red: 6600, stockKw: 169, tunedKw: 215, dyno: "Hub dyno (demo)", conditions: "SAE corrected, 24 C (demo)" },
  { id: "bmw340", car: "BMW 340i (B58)", engine: "3.0 turbo petrol", tune: "Stage 1 ECU + TCU", from: 2000, a: 2100, b: 5200, red: 6500, stockKw: 240, tunedKw: 300, dyno: "Hub dyno (demo)", conditions: "SAE corrected, 22 C (demo)" },
  { id: "hilux", car: "Toyota Hilux 2.8 GD-6", engine: "2.8 turbo diesel", tune: "Stage 1 ECU", from: 1200, a: 1700, b: 2900, red: 4300, stockKw: 130, tunedKw: 165, dyno: "Hub dyno (demo)", conditions: "SAE corrected, 26 C (demo)" },
  { id: "a45", car: "Mercedes A45 AMG", engine: "2.0 turbo petrol", tune: "Stage 2 ECU + TCU", from: 3000, a: 3600, b: 5600, red: 7200, stockKw: 280, tunedKw: 335, dyno: "Hub dyno (demo)", conditions: "SAE corrected, 23 C (demo)" },
];

const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

export function buildCurves(c) {
  const rpm = [];
  for (let r = c.from; r <= c.red; r += 100) rpm.push(r);
  const round = (n) => Math.round(n * 10) / 10;

  let sP, tP;
  if (c.points) {
    rpm.length = 0; sP = []; tP = [];
    c.points.forEach(([r, s, t]) => { rpm.push(r); sP.push(s); tP.push(t); });
  } else {
    const idle = c.from - 400;
    const shape = (r) => (0.55 + 0.45 * smooth((r - idle) / (c.a - idle))) * (1 - 0.32 * smooth((r - c.b) / (c.red - c.b)));
    const gain = (r) => { const x = Math.max(0, Math.min(1, (r - c.from) / (c.red - c.from))); return 0.25 + 0.75 * Math.pow(Math.sin(Math.PI * x), 0.8); };
    const rawS = rpm.map((r) => (shape(r) * r) / 9549);
    const rawT = rpm.map((r) => (shape(r) * (1 + gain(r)) * r) / 9549);
    const ks = c.stockKw / Math.max(...rawS), kt = c.tunedKw / Math.max(...rawT);
    sP = rawS.map((v) => round(v * ks));
    tP = rawT.map((v) => round(v * kt));
  }
  const toT = (P) => P.map((p, i) => round((p * 9549) / rpm[i]));
  return { rpm, sP, tP, sT: toT(sP), tT: toT(tP) };
}
