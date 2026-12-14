# Run from the project root (cpi-performance):  powershell -ExecutionPolicy Bypass -File .\apply-fixes.ps1
$ErrorActionPreference = 'Stop'
if (-not (Test-Path package.json)) { throw 'Run this from the project root (where package.json is).' }
function W([string]$p, [string]$t, [switch]$IfExists) {
  if ($IfExists -and -not (Test-Path $p)) { Write-Host "skip  $p"; return }
  $d = Split-Path $p; if ($d) { New-Item -ItemType Directory -Force $d | Out-Null }
  if ((Test-Path $p) -and -not (Test-Path "$p.bak")) { Copy-Item $p "$p.bak" }
  [IO.File]::WriteAllText((Join-Path (Get-Location) $p), $t, (New-Object Text.UTF8Encoding $false))
  Write-Host "wrote $p"
}

W 'components\hero.css' @'
.hs{position:relative;height:calc(100svh - 72px);min-height:560px;max-height:920px;background:#000;overflow:hidden;color:#fff;touch-action:pan-y}
.hs-track{display:flex;height:100%;transition:transform .95s cubic-bezier(.77,0,.18,1)}
.hs-slide{position:relative;flex:0 0 100%;height:100%;overflow:hidden}
.hs-slide img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.12);transition:transform 7s ease-out}
.hs-slide.on img{transform:scale(1)}
.hs::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.15) 55%,transparent),linear-gradient(0deg,rgba(0,0,0,.7),transparent 40%)}
.hs-copy{position:absolute;z-index:2;left:0;right:0;bottom:130px}
.hs-copy .tag{color:#fff}.hs-copy .tag::before{background:var(--red)}
.hs-copy h1{color:#fff;max-width:14ch;text-shadow:0 4px 30px rgba(0,0,0,.4)}
.btn.light-ghost{color:#fff;border-color:#fff;background:transparent}
.btn.light-ghost:hover{background:var(--red);border-color:var(--red)}
.hs-ui{position:absolute;z-index:3;left:0;right:0;bottom:36px;display:flex;align-items:center;gap:28px}
.hs-count{font:400 22px var(--f-display);letter-spacing:.08em;white-space:nowrap}
.hs-count b{font-weight:400;font-size:34px;color:var(--red)}
.hs-count span{font:500 12px var(--f-body);letter-spacing:.18em;text-transform:uppercase;margin-left:16px;opacity:.8}
.hs-bars{flex:1;display:flex;gap:8px}
.hs-bars button{flex:1;height:22px;background:none;border:0;padding:0;cursor:pointer;position:relative}
.hs-bars button::before{content:"";position:absolute;left:0;right:0;top:10px;height:2px;background:rgba(255,255,255,.3);transition:height .25s,top .25s}
.hs-bars button:hover::before{height:4px;top:9px}
.hs-bars i{position:absolute;left:0;top:10px;height:2px;width:100%;background:var(--red);transform:scaleX(0);transform-origin:left;transition:height .25s,top .25s}
.hs-bars button:hover i{height:4px;top:9px}
.hs-bars .done i{transform:scaleX(1)}
.hs-bars .on i{animation:hsfill linear forwards}
@keyframes hsfill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.hs-arrows{display:flex;gap:8px}
.hs-arrows button{width:48px;height:48px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.5);color:#fff;font-size:20px;cursor:pointer;backdrop-filter:blur(6px);transition:background .25s,border-color .25s,transform .25s}
.hs-arrows button:hover{background:var(--red);border-color:var(--red);transform:translateY(-2px)}
@media(max-width:700px){.hs-copy{bottom:150px}.hs-count span{display:none}.hs-ui{gap:14px}.hs-arrows button{width:42px;height:42px}}
@media(prefers-reduced-motion:reduce){.hs-track{transition:none}.hs-slide img{transition:none;transform:none}}

/* fixes */
.hs{padding:0}
.hs-copy h1{font-size:clamp(34px,min(6vw,11vh),88px);max-width:22ch;margin:12px 0 22px}
'@

W 'components\HeroSlider.js' @'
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
'@

W 'components\PageHero.js' @'
import Image from "next/image";
import "./shell.css";
export default function PageHero({ tag, title, children, image = "/hero/gtr.jpg", alt = "Black Nissan GT-R" }) {
  return (
    <section className="ph">
      <div className="ph-img"><Image src={image} alt={alt} fill sizes="(max-width: 860px) 100vw, 60vw" quality={70} priority /></div>
      <div className="wrap ph-copy">
        <span className="tag">{tag}</span>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
'@



W -IfExists 'components\SlideBanner.js' @'
import Image from "next/image";
import "./slide.css";
// Banner image slides in from the left on load.
export default function SlideBanner({ src, alt, w, h }) {
  return (
    <section className="sb">
      <div className="sb-frame" style={{ aspectRatio: `${w} / ${h}` }}>
        <Image className="sb-img" src={src} alt={alt} width={w} height={h} sizes="100vw" priority />
        <span className="sb-line" aria-hidden="true" />
      </div>
    </section>
  );
}
'@

W -IfExists 'components\VideoGallery.js' @'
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
'@

W 'public\videos\captions.vtt' "WEBVTT`n"

$css = @'

/* perf-mobile-fixes */
.tag,.x-tag{color:#c20500}
.dark .tag,.cta .tag,.ft .tag{color:#ff5b54}
.hs-copy .tag,.ph .tag{color:#fff}
@media(max-width:700px){
  section,.page{padding:60px 0}
  .wrap{padding:0 18px}
  h2{font-size:clamp(30px,9vw,44px)}
  .btn{padding:14px 20px;font-size:13px;margin-right:8px}
  .wa{padding:10px 16px;font-size:13px;right:12px}
  .row{padding:22px 10px}.row h3{font-size:30px}
  .ft .big{font-size:clamp(32px,11vw,60px)}
  .card{padding:22px}.tabs{margin-top:20px}
  .dyno{padding:14px}
}
'@
if ((Get-Content app\globals.css -Raw) -notmatch 'perf-mobile-fixes') { Add-Content app\globals.css $css; Write-Host 'patched app\globals.css' } else { Write-Host 'globals.css already patched' }

if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
  1..4 | ForEach-Object { $v = "public\videos\cpi$_.mp4"; if (Test-Path $v) { ffmpeg -y -loglevel error -ss 1 -i $v -frames:v 1 -vf scale=720:-2 -q:v 4 "public\videos\cpi$_.jpg"; Write-Host "poster cpi$_.jpg" } }
} else { Write-Host 'ffmpeg not found: video cards will show a dark tile until you add public\videos\cpi1.jpg ... cpi4.jpg' }
npm install sharp
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run build
Write-Host 'Done. Now run: npm start   then test http://localhost:3000 in Lighthouse (incognito, mobile).'
