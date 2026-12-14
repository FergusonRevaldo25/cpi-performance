import Link from "next/link";
import PageHero from "@/components/PageHero";
export const metadata = { title: "Services | CPI" };
export default function Services() {
  return (
    <main>
      <PageHero tag="Our services" title="Unlocking your vehicle's true potential.">
        <p>Every vehicle has untapped power waiting to be released. Our specialized software tuning redefines your driving experience.</p>
      </PageHero>
      <section><div className="wrap">
        <div className="grid two-col" style={{ marginTop: 0 }}>
          <div className="card"><h3>ECU software tuning</h3><p>The ECU is the brain of your car. We recalibrate factory software to safely unlock gains in horsepower and torque: a more powerful, responsive and efficient engine, without compromising reliability.</p></div>
          <div className="card"><h3>TCU software tuning</h3><p>Faster, smoother gear changes, optimized shift points and raised torque limits that work seamlessly with an ECU tune.</p></div>
        </div>
        <h2>Why choose CPI?</h2>
        <div className="grid">
          <div className="card"><h3>Reliability first</h3><p>Operates within factory safety parameters.</p></div>
          <div className="card"><h3>Proven results</h3><p>Dyno-proven gains in power and torque.</p></div>
          <div className="card"><h3>Complete solution</h3><p>ECU and TCU working in harmony.</p></div>
        </div>
        <Link href="/dealers" className="btn">Find a dealer <b>→</b></Link><Link href="/contact" className="btn ghost">Contact us <b>→</b></Link>
      </div></section>
    </main>
  );
}
