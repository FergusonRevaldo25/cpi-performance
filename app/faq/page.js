import '../extras.css';
import PageHero from "@/components/PageHero";
import { faqs } from '../../data/products';
export default function FAQ() {
  return (
    <main>
      <PageHero tag="FAQ" title="FAQ"></PageHero>
      <section><div className="wrap">
      
      <div className="x-faq">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>
    </main>
  );
}
