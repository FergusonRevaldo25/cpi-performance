"use client";
import { useState } from "react";
const stock = "M30,230 C90,200 150,150 220,120 C290,92 340,90 400,100 C450,108 480,140 520,190";
const tuned = "M30,222 C90,180 150,118 220,82 C290,52 340,50 400,64 C450,76 482,112 520,170";
export default function Dyno() {
  const [on, setOn] = useState(true);
  return (
    <div className="dyno">
      <div className="seg">
        <button className={!on ? "on" : ""} onClick={() => setOn(false)}>Stock</button>
        <button className={on ? "on" : ""} onClick={() => setOn(true)}>CPI tune</button>
      </div>
      <svg viewBox="0 0 550 260">
        {[50, 100, 150, 200].map(y => <line key={y} x1="30" x2="530" y1={y} y2={y} stroke="#2a2a2e" />)}
        <path d={stock} fill="none" stroke="#8b8b92" strokeWidth="3" />
        {on && <path key="t" d={tuned} fill="none" stroke="#e10600" strokeWidth="4" pathLength="1" className="draw" />}
        <text x="30" y="252" fill="#777" fontSize="11">RPM →</text>
      </svg>
      <small>Illustrative curve. Real dyno results vary by vehicle.</small>
    </div>
  );
}
