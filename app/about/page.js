import Link from "next/link";
import VideoBanner from "@/components/VideoBanner";
export const metadata = { title: "About Us | CPI" };
export default function About() {
  return (
    <main>
      <VideoBanner src="/videos/cpi5.mp4" tag="Our story" title="About us">
        <p>The true potential of a car is hidden in its software.</p>
      </VideoBanner>
      <section><div className="wrap">
        <span className="tag">Who we are</span>
        <h2 style={{ maxWidth: "20ch" }}>The true potential of a car is hidden in its software.</h2>
        <p>Driven by a passion for the ultimate driving experience, we set out to become South Africa's leading authority in engine and gearbox software tuning.</p>
        <div className="grid">
          <div className="card"><h3>The CPI Promise</h3><p>Performance doesn't have to come at the cost of reliability. Every file is optimized so even our highest-performing tunes are safe for daily driving.</p></div>
          <div className="card"><h3>The Science of Performance</h3><p>The meticulous art of software calibration: custom ECU and TCU tunes with tangible, verifiable results.</p></div>
          <div className="card"><h3>How We Work</h3><p>CPI software is distributed through our network of world-class dealers who specialize in upgrades, modification and service.</p></div>
        </div>
        <Link href="/dealers" className="btn">Find a dealer <b>&rarr;</b></Link><Link href="/contact" className="btn ghost">Contact us <b>&rarr;</b></Link>
      </div></section>
    </main>
  );
}