'use client';
import '../extras.css';
import PageHero from "@/components/PageHero";
import Link from 'next/link';
import { useState } from 'react';
import { products } from '../../data/products';
import { useCart, zar } from '../../components/useCart';

const cats = ['All', 'ECU', 'TCU', 'Combo'];

export default function Shop() {
  const { add, count, total } = useCart();
  const [cat, setCat] = useState('All');
  const [added, setAdded] = useState(null);
  const buy = (p) => { add(p); setAdded(p.id); setTimeout(() => setAdded(null), 1300); };
  return (
    <main>
      <PageHero tag="Shop" title="Tune packages"><p>Pick your package, then pay in full or split into 3 with PayJustNow. Installation is booked with your nearest dealer.</p></PageHero>
      <section><div className="wrap">
        <div className="x-pills mid">{cats.map((c) => <button key={c} className={'x-pill ' + (c === cat ? 'on' : '')} onClick={() => setCat(c)}>{c === 'All' ? 'All packages' : c}</button>)}</div>
        <div className="x-shop">
          {products.filter((p) => cat === 'All' || p.cat === cat).map((p) => (
            <article className={'x-prod' + (p.hot ? ' hot' : '')} key={p.id}>
              <div className="x-prod-top"><span className="x-code">{p.code}</span>{p.tag && <span className="x-badge">{p.tag}</span>}</div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="x-prod-foot">
                <div><div className="x-price">{zar(p.price)}</div><small>or 3 x {zar(p.price / 3)} with PayJustNow</small></div>
                <button className={'x-btn' + (added === p.id ? ' red' : '')} onClick={() => buy(p)}>{added === p.id ? 'Added ✓' : 'Add to cart'}</button>
              </div>
            </article>
          ))}
        </div>
        <div className="x-trust">
          <div><b>Dealer installed</b><span>Booked with your nearest CPI dealer</span></div>
          <div><b>Dyno proven</b><span>Gains you can verify</span></div>
          <div><b>Pay in 3</b><span>Interest-free with PayJustNow</span></div>
        </div>
        <p className="x-note">Demo prices are placeholders.</p>
      </div></section>
      {count > 0 && (
        <div className="x-bar">
          <span>{count} item{count > 1 ? 's' : ''} · <b>{zar(total)}</b></span>
          <Link className="x-btn red" href="/checkout">Checkout →</Link>
        </div>
      )}
    </main>
  );
}
