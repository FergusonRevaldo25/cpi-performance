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
