"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./hero.css";

const slides = [
  { img: "/hero/m3-blue.jpg", alt: "Blue BMW M3 outside a modern building", cap: "M-series saloon" },
  { img: "/hero/hilux-red.jpg", alt: "Red Toyota Hilux GR Sport", cap: "GR Sport bakkie" },
  { img: "/hero/m3-touring.jpg", alt: "Blue BMW M3 Touring with the bonnet open", cap: "Under the bonnet" },
  { img: "/hero/hilux-snow.jpg", alt: "Two Toyota Hilux bakkies on a snowy airfield", cap: "Double cab bakkies" },
  { img: "/hero/m3-snow.jpg", alt: "Two blue BMW M3s on a snowy airfield", cap: "Twin M3s" },
  { img: "/hero/hilux-blue.jpg", alt: "Blue Toyota Hilux GR Sport with the bonnet open", cap: "Built for power" },
  { img: "/hero/m8-porsche.jpg", alt: "BMW M8 and Porsche 911 driving on a forest road", cap: "On the road" },
];
const DELAY = 6000;
const pad = (n) => String(n).padStart(2, "0");

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const x0 = useRef(null);
  const go = (n) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), DELAY);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <section
      className="hs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (x0.current === null) return;
        const dx = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        x0.current = null;
      }}
    >
      <div className="hs-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, n) => (
          <div className={`hs-slide${n === i ? " on" : ""}`} key={s.img}>
            <Image src={s.img} alt={s.alt} fill sizes="100vw" quality={70} priority={n === 0} />
          </div>
        ))}
      </div>

      <div className="hs-copy wrap">
        <span className="tag">The Home of Performance Innovation</span>
        <h1>Experience performance innovation with every shift.</h1>
        <Link href="/about" className="btn">About Us <b>&rarr;</b></Link>
        <Link href="/dealers" className="btn ghost light-ghost">Find a dealer <b>&rarr;</b></Link>
      </div>

      <div className="hs-ui wrap">
        <div className="hs-count"><b>{pad(i + 1)}</b> / {pad(slides.length)}<span>{slides[i].cap}</span></div>
        <div className="hs-bars">
          {slides.map((s, n) => (
            <button key={s.img} aria-label={`Go to slide ${n + 1}`} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => go(n)}>
              <i key={n === i ? i : "x"} style={{ animationDuration: `${DELAY}ms`, animationPlayState: paused ? "paused" : "running" }} />
            </button>
          ))}
        </div>
        <div className="hs-arrows">
          <button aria-label="Previous slide" onClick={() => go(i - 1)}>&larr;</button>
          <button aria-label="Next slide" onClick={() => go(i + 1)}>&rarr;</button>
        </div>
      </div>
    </section>
  );
}
