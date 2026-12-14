import VideoGallery from "@/components/VideoGallery";
import Link from "next/link";
import Dyno from "@/components/Dyno";
import Gauge from "@/components/Gauge";
import HeroSlider from "@/components/HeroSlider";
const pillars = [
  [
    "01",
    "Power",
    "Vehicles tuned with CPI software regularly make some of the highest kW figures in their classes.",
  ],
  [
    "02",
    "Efficiency",
    "Enhanced fuel-efficiency on your daily drive, well below your manufacturer's factory claims.",
  ],
  [
    "03",
    "Reliability",
    "Software meticulously optimized so every car remains durable and dependable.",
  ],
];
export default function Home() {
  return (
    <main>
      <HeroSlider />
      <div className="strip">
        <div>
          ECU TUNING ◆ TCU TUNING ◆ DYNO PROVEN ◆ 20+ DEALERS ◆ ECU TUNING ◆ TCU
          TUNING ◆ DYNO PROVEN 20+ DEALERS ◆{" "}
        </div>
      </div>
      <section className="dark">
        <div className="wrap">
          <span className="tag">See it in action</span>
          <h2>Performance on video</h2>
          <VideoGallery />
        </div>
      </section>
      <section>
        <div className="wrap two">
          <div>
            <span className="tag">Welcome to CPI</span>
            <h2>The home of performance innovation</h2>
            <p>
              We are industry leaders in vehicle software and performance
              modifications, with over 20 certified dealers nation-wide and
              internationally.
            </p>
            <p>
              Whether you are chasing a 10 second 1/4 mile or looking to stretch
              your tank further, we have something for you.
            </p>
            <Link href="/services" className="btn">
              Find out more <b>→</b>
            </Link>
          </div>
          <div className="panel">
            <Gauge />
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="wrap two">
          <div>
            <span className="tag">The CPI difference</span>
            <h2>Chasing a 10 second quarter mile or a longer tank?</h2>
            <p>
              CPI has developed the most reliable and consistent software tuning
              packages, optimized for all makes and models, using the best
              remapping system and software on the market.
            </p>
          </div>
          <Dyno />
        </div>
      </section>
      <section>
        <div className="wrap">
          <span className="tag">What makes us the best?</span>
          {pillars.map(([n, t, d]) => (
            <div className="row" key={n}>
              <em>{n}</em>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Find a dealer closest to you</h2>
          <Link href="/dealers" className="btn light">
            Find a dealer <b>→</b>
          </Link>
        </div>
      </section>
    </main>
  );
}
