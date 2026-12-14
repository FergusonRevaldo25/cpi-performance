import "./social.css";

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/cpiperformance", icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  { label: "Instagram", href: "https://www.instagram.com/cpiperformance/", icon: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></> },
  { label: "WhatsApp", href: "https://api.whatsapp.com/send/?phone=27845014334&text&type=phone_number&app_absent=0", icon: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /> },
  { label: "TikTok", href: "https://www.tiktok.com/@cpicpt", icon: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></> },
];

export default function SocialLinks({ light = false }) {
  return (
    <div className={`social${light ? " light" : ""}`}>
      {socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{s.icon}</svg>
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  );
}
