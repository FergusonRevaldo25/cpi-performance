"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CartLink from "./CartLink";
import "./shell.css";
import "./header-extra.css";

const left = [["/", "Home"], ["/about", "About Us"], ["/services", "Services"], ["/dyno", "Dyno"]];
const right = [["/dealers", "Dealers"], ["/shop", "Shop"], ["/contact", "Contact Us"]];

export default function Header() {
  const path = usePathname();
  const item = ([h, l]) => <Link key={h} href={h} className={path === h ? "on" : ""}>{l}</Link>;
  return (
    <header className="hd">
      <div className="wrap hd-in">
        <nav className="hd-l">{left.map(item)}</nav>
        <Link href="/" className="logo-slot" aria-label="CPI Performance Innovation, home" />
        <nav className="hd-r">{right.map(item)}<CartLink /></nav>
      </div>
    </header>
  );
}
