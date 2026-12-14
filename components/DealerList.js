"use client";
import { useState } from "react";
import { dealers } from "@/data/dealers";
export default function DealerList() {
  const regions = Object.keys(dealers);
  const [r, setR] = useState(regions[0]);
  const list = dealers[r];
  return (
    <>
      <div className="tabs">{regions.map(x => <button key={x} className={x === r ? "on" : ""} onClick={() => setR(x)}>{x}</button>)}</div>
      <div className="grid">
        {list.length ? list.map(d => (
          <div className="card" key={d.name}><h3>{d.name}</h3><p>📍 {d.loc}</p>
            {d.tel.map(t => <p key={t}>📞 {t}</p>)}{d.mail && <p>📧 <a href={`mailto:${d.mail}`}>{d.mail}</a></p>}</div>
        )) : <div className="card"><h3>Details coming soon</h3><p>No listing yet for {r}. Contact CPI HQ and we'll connect you with a specialist.</p></div>}
      </div>
    </>
  );
}
