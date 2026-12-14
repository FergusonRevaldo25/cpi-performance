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
