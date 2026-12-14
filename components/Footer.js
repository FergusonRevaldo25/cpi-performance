import Link from "next/link";
import SocialLinks from "./SocialLinks";
import "./footer-extra.css";
export default function Footer() {
  return (
    <footer className="ft"><div className="wrap">
      <div className="big">LET'S COMMUNICATE</div>
      <SocialLinks />
      <p><Link href="/enquire">Enquire</Link> · <Link href="/builds">Builds</Link> · <Link href="/faq">FAQ</Link> · <Link href="/shop">Shop</Link></p>
      <p><a href="mailto:info@cpituned.co.za">info@cpituned.co.za</a> · <a href="tel:+27845014334">+27 84 501 4334</a> · KZN, South Africa</p>
      <small>© CPI Performance Innovation 2025 · Built by <a href="https://magmedia.co.za/">MAGMedia</a></small>
    </div></footer>
  );
}
