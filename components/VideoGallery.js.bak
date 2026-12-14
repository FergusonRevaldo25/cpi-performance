"use client";
import { useEffect, useState } from "react";
import "./videos.css";

// Put your files in /public/videos/ as cpi1.mp4 ... cpi4.mp4
export const videos = [
  { src: "/videos/cpi1.mp4", title: "CPI in action" },
  { src: "/videos/cpi2.mp4", title: "Dyno day" },
  { src: "/videos/cpi3.mp4", title: "On the road" },
  { src: "/videos/cpi4.mp4", title: "Built for power" },
];

export default function VideoGallery() {
  const [open, setOpen] = useState(null);
  const n = videos.length;

  useEffect(() => {
    if (open === null) return;
    const key = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % n);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + n) % n);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [open, n]);

  const play = (e) => e.currentTarget.querySelector("video")?.play().catch(() => {});
  const stop = (e) => { const v = e.currentTarget.querySelector("video"); if (v) { v.pause(); v.currentTime = 0; } };

  return (
    <>
      <div className="vg">
        {videos.map((v, i) => (
          <button key={v.src} className="vg-card" onMouseEnter={play} onMouseLeave={stop} onClick={() => setOpen(i)} aria-label={`Play ${v.title}`}>
            <video src={v.src} poster={v.src.replace(".mp4", ".jpg")} muted loop playsInline preload="none"><track kind="captions" src="/videos/captions.vtt" srcLang="en" label="English" /></video>
            <span className="vg-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
            <span className="vg-cap"><em>{String(i + 1).padStart(2, "0")}</em>{v.title}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="vg-modal" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="vg-box" onClick={(e) => e.stopPropagation()}>
            <video key={open} src={videos[open].src} controls autoPlay playsInline><track kind="captions" src="/videos/captions.vtt" srcLang="en" label="English" /></video>
            <div className="vg-bar">
              <span>{videos[open].title} &middot; {open + 1}/{n}</span>
              <div>
                <button onClick={() => setOpen((open - 1 + n) % n)} aria-label="Previous">&larr;</button>
                <button onClick={() => setOpen((open + 1) % n)} aria-label="Next">&rarr;</button>
                <button onClick={() => setOpen(null)} aria-label="Close">&times;</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
