import Link from "next/link";
import { profile } from "@/lib/content";

function SocialMark({ network }: { network: "linkedin" | "x" | "facebook" | "github" }) {
  if (network === "linkedin") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.5 9.2h3.4v11.3H3.5V9.2Zm5.4 0h3.2v1.5h.05c.45-.85 1.55-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18v6.37H16v-5.65c0-1.35-.02-3.08-1.88-3.08-1.89 0-2.18 1.48-2.18 2.98v5.75H8.9V9.2Z"/></svg>;
  if (network === "x") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.58L5.42 22H2.3l7.25-8.29L1.9 2h6.4l4.43 6.97L18.9 2Zm-1.1 18h1.73L7.37 3.87H5.52L17.8 20Z"/></svg>;
  if (network === "facebook") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.6 21v-8.2h2.76l.41-3.2H13.6V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14C16.6 3.05 15.52 3 14.26 3c-2.64 0-4.45 1.61-4.45 4.57V9.6H7v3.2h2.81V21h3.8Z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.02.76 2.07v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
}

export function SiteFooter() {
  const socials = [
    { network: "linkedin" as const, label: "LinkedIn", href: profile.links.linkedin },
    { network: "x" as const, label: "X", href: profile.links.x },
    { network: "facebook" as const, label: "Facebook", href: profile.links.facebook },
    { network: "github" as const, label: "GitHub repository", href: profile.links.github }
  ];

  return <footer className="site-footer">
    <span>© {new Date().getFullYear()} · ZOHAIB QAISER</span>
    <nav className="footer-socials" aria-label="Zohaib Qaiser's social profiles">
      {socials.map((item) => <a key={item.network} href={item.href} target="_blank" rel="me noreferrer" aria-label={item.label} title={item.label}><SocialMark network={item.network}/></a>)}
    </nav>
    <Link className="footer-compass" href="/"><img src="/icon.svg" alt=""/> BUILT TO FIND THE WAY</Link>
    <Link className="footer-home" href="/">BACK TO THE BEGINNING ↑</Link>
  </footer>;
}
