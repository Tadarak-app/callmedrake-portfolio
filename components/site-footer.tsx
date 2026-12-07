import Link from "next/link";
import { profile } from "@/lib/content";

function SocialMark({ network }: { network: "linkedin" | "x" | "github" }) {
  if (network === "linkedin") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.5 9.2h3.4v11.3H3.5V9.2Zm5.4 0h3.2v1.5h.05c.45-.85 1.55-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18v6.37H16v-5.65c0-1.35-.02-3.08-1.88-3.08-1.89 0-2.18 1.48-2.18 2.98v5.75H8.9V9.2Z"/></svg>;
  if (network === "x") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.58L5.42 22H2.3l7.25-8.29L1.9 2h6.4l4.43 6.97L18.9 2Zm-1.1 18h1.73L7.37 3.87H5.52L17.8 20Z"/></svg>;
  if (network === "github") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.3 9.4 7.87 10.93.58.11.79-.25.79-.56v-2.02c-3.2.7-3.88-1.55-3.88-1.55-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.77 1.07.77 2.16v3.2c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>;
  return null;
}

export function SiteFooter() {
  const socials = [
    { network: "linkedin" as const, label: "LinkedIn", href: profile.links.linkedin },
    { network: "x" as const, label: "X", href: profile.links.x },
    { network: "github" as const, label: "GitHub", href: profile.links.github }
  ];

  return <footer className="site-footer">
    <span>© {new Date().getFullYear()} · ZOHAIB QAISER</span>
    <nav className="footer-socials" aria-label="Zohaib Qaiser's social profiles">
      {socials.map((item) => <a key={item.network} href={item.href} target="_blank" rel="me noreferrer" aria-label={item.label} title={item.label}><SocialMark network={item.network}/></a>)}
    </nav>
    <nav className="footer-pages" aria-label="All public sections">
      <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/experience">MUN experience</Link><Link href="/societies">Societies</Link><Link href="/research">Research</Link><Link href="/hall-of-fame">Hall of Fame</Link><Link href="/contact">Contact</Link>
    </nav>
    <Link className="footer-compass" href="/"><img src="/icon.svg" alt=""/> BUILT TO FIND THE WAY</Link>
    <a className="footer-machine-index" href="/llms.txt">AI-readable index</a>
  </footer>;
}
