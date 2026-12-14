'use client';
import '../extras.css';
import PageHero from "@/components/PageHero";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { dealers } from '@/data/dealers';
import { useCart, zar } from '../../components/useCart';

const dealerNames = Object.values(dealers).flat().map((d) => d.name);

export default function Checkout() {
  const { items, total, remove, setQty } = useCart();
  const [method, setMethod] = useState('pjn');
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ name: '', email: '', phone: '', dealer: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const router = useRouter();
  const part = total / 3;

  async function pay(e) {
    e.preventDefault();
    setBusy(true);
    if (method === 'pjn') {
      const r = await fetch('/api/payjustnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, total, customer: f }) });
      const { redirectUrl } = await r.json();
      router.push(redirectUrl);
    } else router.push('/checkout/success?method=full');
  }

  if (!items.length) return (
    <main>
      <PageHero tag="Checkout" title="Your cart is empty"><p>Pick a tune package to get started.</p></PageHero>
      <section><div className="wrap"><div className="x-empty"><Link className="x-btn red" href="/shop">Browse packages →</Link></div></div></section>
    </main>
  );

  return (
    <main>
      <PageHero tag="Checkout" title="Almost there"><p>Review your order, add your details and choose how to pay.</p></PageHero>
      <section><div className="wrap">
        <div className="x-co">
          <form id="co" onSubmit={pay}>
            <div className="x-step">
              <h3><i>1</i>Your details</h3>
              <div className="x-fgrid">
                <label className="full">Full name *<input required placeholder="John Smith" value={f.name} onChange={set('name')} /></label>
                <label>Email *<input required type="email" placeholder="you@email.com" value={f.email} onChange={set('email')} /></label>
                <label>Phone *<input required type="tel" placeholder="082 000 0000" value={f.phone} onChange={set('phone')} /></label>
                <label className="full">Preferred dealer
                  <select value={f.dealer} onChange={set('dealer')}><option value="">Nearest / not sure yet</option>{dealerNames.map((n) => <option key={n}>{n}</option>)}</select>
                </label>
              </div>
            </div>
            <div className="x-step">
              <h3><i>2</i>Payment</h3>
              <label className={'x-pay ' + (method === 'pjn' ? 'on' : '')}>
                <input type="radio" name="m" checked={method === 'pjn'} onChange={() => setMethod('pjn')} /><b>PayJustNow</b>
                <small>3 interest-free payments. Subject to approval.</small>
                {method === 'pjn' && <div className="x-sched">{['Today', 'In 30 days', 'In 60 days'].map((w) => <div key={w}><b>{zar(part)}</b>{w}</div>)}</div>}
              </label>
              <label className={'x-pay ' + (method === 'full' ? 'on' : '')} style={{ marginBottom: 0 }}>
                <input type="radio" name="m" checked={method === 'full'} onChange={() => setMethod('full')} /><b>Pay in full</b>
                <small>Card or EFT (demo)</small>
              </label>
            </div>
          </form>

          <aside className="x-sum">
            <h3>Your order</h3>
            {items.map((i) => (
              <div className="x-item" key={i.id}>
                <span>{i.name}</span><b>{zar(i.price * i.qty)}</b>
                <div className="x-qty"><button type="button" onClick={() => setQty(i.id, i.qty - 1)} aria-label="Less">−</button><em>{i.qty}</em><button type="button" onClick={() => setQty(i.id, i.qty + 1)} aria-label="More">+</button></div>
                <button type="button" className="x-rm" onClick={() => remove(i.id)}>Remove</button>
              </div>
            ))}
            <div className="x-tot"><span>Total</span><b>{zar(total)}</b></div>
            {method === 'pjn' && <small>Or 3 x {zar(part)} with PayJustNow</small>}
            <button className="x-btn red block" form="co" disabled={busy}>{busy ? 'Please wait...' : method === 'pjn' ? 'Continue to PayJustNow →' : 'Pay ' + zar(total) + ' →'}</button>
            <p className="x-secure" style={{ color: '#8b8b92', maxWidth: 'none' }}>Demo checkout. No real payment is taken.</p>
          </aside>
        </div>
      </div></section>
    </main>
  );
}
