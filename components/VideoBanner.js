"use client";
import { useEffect, useRef } from "react";
import "./videobanner.css";

// Full-width autoplay background video with live title text.
export default function VideoBanner({ src, poster, tag, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); return; }
    v.play().catch(() => {});
  }, []);
  return (
    <section className="vb">
      <video ref={ref} className="vb-video" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}>
        <track kind="captions" src="/videos/captions.vtt" srcLang="en" label="English" />
      </video>
      <div className="vb-shade" aria-hidden="true" />
      <div className="wrap vb-copy">
        {tag && <span className="tag">{tag}</span>}
        <h1>{title}</h1>
        {children}
      </div>
      <span className="vb-line" aria-hidden="true" />
    </section>
  );
}