import '../../extras.css';
import PageHero from "@/components/PageHero";
import Link from 'next/link';
import { zar } from '../../../components/useCart';

export default async function PJNDemo({ searchParams }) {
  const sp = await searchParams;
  const amount = Number(sp?.amount || 0);
  return (
    <main>
      <PageHero tag="Demo" title="Split into 3"></PageHero>
      <section><div className="wrap" style={{ maxWidth: 640 }}>
      
      
      <div className="x-row"><span>Order {sp?.ref}</span><b>{zar(amount)}</b></div>
      <div className="x-row"><span>Pay today</span><b>{zar(amount / 3)}</b></div>
      <div className="x-row"><span>In 30 days</span><b>{zar(amount / 3)}</b></div>
      <div className="x-row"><span>In 60 days</span><b>{zar(amount / 3)}</b></div>
      <p style={{ display: 'flex', gap: 10 }}>
        <Link className="x-btn red" href="/checkout/success?method=pjn">Approve (demo)</Link>
        <Link className="x-btn ghost" href="/checkout">Cancel</Link>
      </p>
    </div></section>
    </main>
  );
}
