# Run from the project root:  powershell -ExecutionPolicy Bypass -File .\apply-about-video.ps1
$ErrorActionPreference = 'Stop'
if (-not (Test-Path package.json)) { throw 'Run this from the project root.' }
function W([string]$p, [string]$t) {
  $d = Split-Path $p; if ($d) { New-Item -ItemType Directory -Force $d | Out-Null }
  if ((Test-Path $p) -and -not (Test-Path "$p.bak")) { Copy-Item $p "$p.bak" }
  [IO.File]::WriteAllText((Join-Path (Get-Location) $p), $t, (New-Object Text.UTF8Encoding $false)); Write-Host "wrote $p"
}

W 'components\VideoBanner.js' @'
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
'@

W 'components\videobanner.css' @'
.vb{position:relative;background:#000;color:#fff;overflow:hidden;padding:0;height:clamp(340px,62vh,640px);display:flex;align-items:flex-end;border-bottom:3px solid var(--red)}
.vb-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.vb-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.7),rgba(0,0,0,.2) 60%,transparent),linear-gradient(0deg,rgba(0,0,0,.75),transparent 55%)}
.vb-copy{position:relative;z-index:1;width:100%;padding-block:56px}
.vb .tag{color:#fff}
.vb h1{color:#fff;font-size:clamp(44px,8vw,110px);max-width:14ch;margin:12px 0 14px;text-shadow:0 4px 30px rgba(0,0,0,.4);animation:vbin 1s cubic-bezier(.2,.8,.2,1) both}
.vb p{color:#d4d4d9;margin:0;max-width:52ch}
.vb-line{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,var(--red),transparent 70%);transform:scaleX(0);transform-origin:left;animation:vbline 1.2s .5s ease forwards}
@keyframes vbin{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}
@keyframes vbline{to{transform:scaleX(1)}}
@media(max-width:700px){.vb{height:clamp(300px,55vh,480px)}.vb-copy{padding-block:36px}}
@media(prefers-reduced-motion:reduce){.vb h1,.vb-line{animation:none;transform:none;opacity:1}}
'@

W 'app\about\page.js' @'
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
'@

if (-not (Test-Path public\videos\captions.vtt)) { [IO.File]::WriteAllText((Join-Path (Get-Location) 'public\videos\captions.vtt'), "WEBVTT`n") }
if (-not (Test-Path public\videos\cpi5.mp4)) { Write-Host 'REMINDER: copy cpi5.mp4 into public\videos\' -ForegroundColor Yellow }
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Write-Host 'Done. Run: npm run dev   (or npm run build ; npm start)'
