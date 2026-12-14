"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { dynoCars, buildCurves } from "../data/dyno";
import "./dyno.css";

const W = 900, H = 420, ML = 58, MR = 22, MT = 20, MB = 44;
const peak = (a) => a.reduce((b, v, i) => (v > a[b] ? i : b), 0);
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const fmt = (n, d = 0) => n.toLocaleString("en-ZA", { minimumFractionDigits: d, maximumFractionDigits: d });

function analyse(cu) {
  const { rpm, sP, tP, sT, tT } = cu;
  const ps = peak(sP), pt = peak(tP), ts = peak(sT), tt = peak(tT);
  const avgGain = mean(tP.map((v, i) => v - sP[i]));
  const avgPct = (mean(tP) / mean(sP) - 1) * 100;
  const lim = tP[pt] * 0.9;
  const band = rpm.filter((_, i) => tP[i] >= lim);
  const bestI = peak(tP.map((v, i) => v - sP[i]));
  return {
    pkS: sP[ps], pkT: tP[pt], pkSr: rpm[ps], pkTr: rpm[pt],
    nmS: sT[ts], nmT: tT[tt], nmSr: rpm[ts], nmTr: rpm[tt],
    avgGain, avgPct, bandLo: band[0], bandHi: band[band.length - 1],
    bestRpm: rpm[bestI], bestGain: tP[bestI] - sP[bestI],
  };
}

export default function DynoLab() {
  const [id, setId] = useState(dynoCars[0].id);
  const [metric, setMetric] = useState("P");
  const [showS, setShowS] = useState(true);
  const [showT, setShowT] = useState(true);
  const [hi, setHi] = useState(null);

  const car = dynoCars.find((c) => c.id === id);
  const cu = useMemo(() => buildCurves(car), [car]);
  const an = useMemo(() => analyse(cu), [cu]);
  const all = useMemo(() => dynoCars.map((c) => { const a = analyse(buildCurves(c)); return { c, kw: a.pkT - a.pkS, pct: (a.pkT / a.pkS - 1) * 100, nm: a.nmT - a.nmS }; }).sort((x, y) => y.pct - x.pct), []);

  const { rpm } = cu;
  const A = metric === "P" ? cu.sP : cu.sT, B = metric === "P" ? cu.tP : cu.tT;
  const unit = metric === "P" ? "kW" : "Nm";
  const n = rpm.length;
  const yMax = Math.ceil(Math.max(...A, ...B) * 1.08 / 50) * 50;
  const X = (i) => ML + (i / (n - 1)) * (W - ML - MR);
  const Y = (v) => H - MB - (v / yMax) * (H - MT - MB);
  const line = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const area = line(B) + " " + [...A].map((v, i) => [X(i), Y(v)]).reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
  const yTicks = [0, 1, 2, 3, 4, 5].map((k) => (yMax / 5) * k);
  const xTicks = rpm.map((r, i) => [r, i]).filter(([r]) => r % 1000 === 0);
  const pI = peak(B);

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const cx = (e.touches ? e.touches[0].clientX : e.clientX);
    const px = ((cx - r.left) / r.width) * W;
    setHi(Math.max(0, Math.min(n - 1, Math.round(((px - ML) / (W - ML - MR)) * (n - 1)))));
  };
  const h = hi === null ? pI : hi;

  const rows = rpm.map((r, i) => i).filter((i) => rpm[i] % 500 === 0 && rpm[i] >= car.from + 500);

  return (
    <div className="dl">
      <div className="x-pills">{dynoCars.map((c) => <button key={c.id} className={"x-pill " + (c.id === id ? "on" : "")} onClick={() => { setId(c.id); setHi(null); }}>{c.car}</button>)}</div>

      <div className="dl-kpis">
        <div className="dl-kpi"><span>Peak power</span><b>{fmt(an.pkT)}<small> kW</small></b><em>+{fmt(an.pkT - an.pkS)} kW · +{fmt((an.pkT / an.pkS - 1) * 100, 1)}%</em><i>Stock {fmt(an.pkS)} kW @ {fmt(an.pkSr)} rpm</i></div>
        <div className="dl-kpi"><span>Peak torque</span><b>{fmt(an.nmT)}<small> Nm</small></b><em>+{fmt(an.nmT - an.nmS)} Nm · +{fmt((an.nmT / an.nmS - 1) * 100, 1)}%</em><i>Stock {fmt(an.nmS)} Nm @ {fmt(an.nmSr)} rpm</i></div>
        <div className="dl-kpi"><span>Average gain</span><b>+{fmt(an.avgGain, 1)}<small> kW</small></b><em>+{fmt(an.avgPct, 1)}% across the rev range</em><i>Biggest: +{fmt(an.bestGain)} kW @ {fmt(an.bestRpm)} rpm</i></div>
        <div className="dl-kpi"><span>Power band</span><b>{fmt(an.bandLo)}-{fmt(an.bandHi)}<small> rpm</small></b><em>Within 10% of peak power</em><i>{fmt(an.bandHi - an.bandLo)} rpm wide</i></div>
      </div>

      <div className="dl-panel">
        <div className="dl-head">
          <div className="seg">
            <button className={metric === "P" ? "on" : ""} onClick={() => setMetric("P")}>Power (kW)</button>
            <button className={metric === "T" ? "on" : ""} onClick={() => setMetric("T")}>Torque (Nm)</button>
          </div>
          <div className="dl-legend">
            <button className={showS ? "on" : ""} onClick={() => setShowS(!showS)}><i style={{ background: "#8b8b92" }} />Stock</button>
            <button className={showT ? "on" : ""} onClick={() => setShowT(!showT)}><i style={{ background: "#e10600" }} />CPI tune</button>
          </div>
        </div>

        <div className="dl-read">
          <b>{fmt(rpm[h])} rpm</b>
          <span>Stock <u>{fmt(A[h], 1)} {unit}</u></span>
          <span>CPI <u className="r">{fmt(B[h], 1)} {unit}</u></span>
          <span>Gain <u className="g">+{fmt(B[h] - A[h], 1)} {unit} (+{fmt((B[h] / A[h] - 1) * 100, 1)}%)</u></span>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="dl-svg" onMouseMove={move} onTouchMove={move} onMouseLeave={() => setHi(null)}>
          {yTicks.map((v) => <g key={v}><line x1={ML} x2={W - MR} y1={Y(v)} y2={Y(v)} stroke="#2a2a2e" /><text x={ML - 10} y={Y(v) + 4} textAnchor="end" fill="#777" fontSize="12">{fmt(v)}</text></g>)}
          {xTicks.map(([r, i]) => <g key={r}><line x1={X(i)} x2={X(i)} y1={MT} y2={H - MB} stroke="#1c1c20" /><text x={X(i)} y={H - MB + 22} textAnchor="middle" fill="#777" fontSize="12">{r / 1000}k</text></g>)}
          <text x={ML} y={12} fill="#777" fontSize="11">{unit}</text>
          <text x={W - MR} y={H - 6} textAnchor="end" fill="#777" fontSize="11">RPM</text>
          {showS && showT && <path d={area} fill="rgba(225,6,0,.16)" />}
          {showS && <path d={line(A)} fill="none" stroke="#8b8b92" strokeWidth="3" />}
          {showT && <path key={id + metric} d={line(B)} fill="none" stroke="#e10600" strokeWidth="4" pathLength="1" className="draw" />}
          {showT && <g><circle cx={X(pI)} cy={Y(B[pI])} r="6" fill="#e10600" stroke="#fff" strokeWidth="2" /><text x={X(pI)} y={Y(B[pI]) - 14} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Peak {fmt(B[pI])}</text></g>}
          <line x1={X(h)} x2={X(h)} y1={MT} y2={H - MB} stroke="#fff" strokeOpacity=".5" strokeDasharray="4 4" />
          {showS && <circle cx={X(h)} cy={Y(A[h])} r="5" fill="#8b8b92" stroke="#fff" />}
          {showT && <circle cx={X(h)} cy={Y(B[h])} r="5" fill="#e10600" stroke="#fff" />}
        </svg>
        <small className="dl-note">Hover or drag across the chart to read values at any rpm. Torque is derived from power (Nm = kW x 9549 / rpm). <b>Demo data.</b></small>
      </div>

      <div className="dl-two">
        <div className="dl-panel">
          <h3>Gain by rpm</h3>
          <div className="dl-tw"><table className="dl-table">
            <thead><tr><th>RPM</th><th>Stock kW</th><th>CPI kW</th><th>Gain</th><th>Stock Nm</th><th>CPI Nm</th><th>Gain</th></tr></thead>
            <tbody>{rows.map((i) => (
              <tr key={i} className={i === h ? "hl" : ""} onMouseEnter={() => setHi(i)}>
                <td>{fmt(rpm[i])}</td><td>{fmt(cu.sP[i], 1)}</td><td>{fmt(cu.tP[i], 1)}</td><td className="g">+{fmt((cu.tP[i] / cu.sP[i] - 1) * 100, 1)}%</td>
                <td>{fmt(cu.sT[i])}</td><td>{fmt(cu.tT[i])}</td><td className="g">+{fmt((cu.tT[i] / cu.sT[i] - 1) * 100, 1)}%</td>
              </tr>))}</tbody>
          </table></div>
        </div>

        <div className="dl-panel">
          <h3>Test details</h3>
          <dl className="dl-spec">
            <dt>Vehicle</dt><dd>{car.car}</dd>
            <dt>Engine</dt><dd>{car.engine}</dd>
            <dt>Tune</dt><dd>{car.tune}</dd>
            <dt>Dyno</dt><dd>{car.dyno}</dd>
            <dt>Conditions</dt><dd>{car.conditions}</dd>
            <dt>Range</dt><dd>{fmt(car.from)}-{fmt(car.red)} rpm</dd>
          </dl>
          <Link href="/enquire" className="btn">Tune my car <b>→</b></Link>
        </div>
      </div>

      <div className="dl-panel">
        <h3>Gains across all vehicles</h3>
        <p className="dl-sub">Peak power gain. Select a bar to open that car.</p>
        {all.map(({ c, kw, pct }) => (
          <button key={c.id} className={"dl-bar" + (c.id === id ? " on" : "")} onClick={() => { setId(c.id); setHi(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            <span>{c.car}</span>
            <div><i style={{ width: `${Math.min(100, pct * 3.2)}%` }} /></div>
            <b>+{fmt(kw)} kW <em>+{fmt(pct, 1)}%</em></b>
          </button>
        ))}
      </div>
    </div>
  );
}
