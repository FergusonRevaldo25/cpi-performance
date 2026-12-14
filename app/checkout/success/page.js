import '../../extras.css';
import PageHero from "@/components/PageHero";
import Link from 'next/link';
import ClearCart from '../../../components/ClearCart';

export default async function Success({ searchParams }) {
  const sp = await searchParams;
  return (
    <main>
      <PageHero tag="Order" title="Order confirmed"><p>{sp?.method === 'pjn' ? 'Your PayJustNow plan is set up (demo).' : 'Payment received (demo).'} Your nearest CPI dealer will contact you to book installation.</p></PageHero>
      <section><div className="wrap">
      <ClearCart />
      
      
      <Link className="x-btn" href="/dealers">Find a dealer</Link>
    </div></section>
    </main>
  );
}
