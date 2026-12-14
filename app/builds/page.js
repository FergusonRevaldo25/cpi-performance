'use client';
import '../extras.css';
import PageHero from "@/components/PageHero";
import { useState } from 'react';
import { builds } from '../../data/products';

export default function Builds() {
  const brands = ['All', ...new Set(builds.map((b) => b.brand))];
  const [b, setB] = useState('All');
  return (
    <main>
      <PageHero tag="Builds" title="Builds"><p>Customer cars running CPI software.</p></PageHero>
      <section><div className="wrap">
      
      
      <div className="x-pills">{brands.map((x) => <button key={x} className={'x-pill ' + (x === b ? 'on' : '')} onClick={() => setB(x)}>{x}</button>)}</div>
      <div className="x-grid">
        {builds.filter((x) => b === 'All' || x.brand === b).map((x) => (
          <div className="x-card" key={x.car}>
            <div className="x-ph">Photo placeholder</div>
            <h3 style={{ margin: 0 }}>{x.car}</h3>
            <span className="x-tag">{x.tune}</span>
            <b>{x.spec}</b>
          </div>
        ))}
      </div>
      <p className="x-note">*Placeholder data. Use real customer cars and verified figures.</p>
    </div></section>
    </main>
  );
}
