"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { credentials, locations, papers, profile, societies, type ViewId } from "@/lib/content";

const nav: { id: ViewId; label: string; roman: string }[] = [
  { id: "home", label: "Home", roman: "I" }, { id: "map", label: "Experience map", roman: "II" },
  { id: "societies", label: "Societies", roman: "III" }, { id: "legal", label: "Legal & policy", roman: "IV" },
  { id: "contact", label: "Contact", roman: "V" }
];
const quotes = ["A good route begins with a better question.", "Tadarak has zero ads. A little peace at sea.", "The map is not the voyage, Captain.", "Keep your compass. Change your course when the facts do."];

function Icon({ name }: { name: string }) {
  if (name === "arrow") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
  if (name === "compass") return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="m20.8 11.2-3.4 7.4-7.4 3.4 3.4-7.4z"/><circle cx="16" cy="16" r="1"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19c5-8 11-8 16 0M6 14c4-5 8-5 12 0M9 9c2-2 4-2 6 0"/><circle cx="12" cy="5" r="1"/></svg>;
}

function CoordinatesMap({ onSelect }: { onSelect: (id: string) => void }) {
  const point = (lat: number, lon: number) => ({ x: ((lon + 180) / 360) * 900, y: 56 + ((82 - lat) / 140) * 360 });
  return <div className="map-frame">
    <div className="map-topline"><span>THE KNOWN WORLD · FIELD LOG</span><span className="map-live"><i /> {String(locations.length).padStart(2, "0")} COORDINATES MARKED</span></div>
    <svg className="world-map" viewBox="0 0 900 416" role="img" aria-label="Stylized world map with conference locations">
      <defs><pattern id="grid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#d4af37" strokeOpacity=".07" strokeWidth=".6"/></pattern><radialGradient id="sea"><stop stopColor="#153040"/><stop offset="1" stopColor="#0c1720"/></radialGradient></defs>
      <rect width="900" height="416" fill="url(#sea)"/><rect width="900" height="416" fill="url(#grid)"/>
      <g fill="#18302f" stroke="#b89638" strokeOpacity=".48" strokeWidth="1.2">
        <path d="m71 91 38-24 40 4 21 16 41-1 22 20-14 18-31 7-12 24-28 1-9 22-34 3-9-25-22-12-21-25 9-28 18-12zm91 73 30 12 18 29-9 38-23 28-8 45-23 30-13-14 2-41-14-28 14-28-5-37 20-34zm102-92 34-19 47 4 24 21-6 21-38 4-19 17-37-10-22-20zm114 5 41-15 65 5 39 18 42 1 18 16 49-9 31 20-8 16-51 0-18 14-44-6-21 18-28-5-20-31-34-1-17-23-33 2-24-15zm87 77 31-13 40 12 9 25-16 32-23 14-6 31-29 14-25-29-17-39 15-28zm132-46 24-10 28 13 9 23-20 13-27-10zm-58 138 40-13 36 19 6 22-33 18-34-14z"/>
        <path d="m695 92 36-18 40 5 26 19-10 17-32 2-23 15-33-9z"/>
      </g>
      <g className="map-lines"><path d="M0 208H900M450 0V416"/><ellipse cx="450" cy="208" rx="310" ry="100"/><ellipse cx="450" cy="208" rx="150" ry="205"/></g>
      {locations.map((item) => { const p = point(item.coordinates[0], item.coordinates[1]); return <g key={item.id} className="map-pin" role="button" tabIndex={0} aria-label={`Show ${item.city}, ${item.country}`} onClick={() => onSelect(item.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onSelect(item.id); }}>
        <circle className="pin-ring" cx={p.x} cy={p.y} r="13"/><circle className="pin-dot" cx={p.x} cy={p.y} r="4"/><text x={p.x + 13} y={p.y - 10}>{item.city.toUpperCase()}</text>
      </g>; })}
    </svg>
    <div className="map-legend"><span><b className="legend-dot" /> Conference / mission coordinates</span><span>Click a pin to open the log</span></div>
  </div>;
}

function Reis() {
  const eyeRef = useRef<HTMLSpanElement>(null);
  const [sleeping, setSleeping] = useState(false);
  const [bubble, setBubble] = useState("");
  const [flip, setFlip] = useState(false);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const resetIdle = () => { setSleeping(false); if (idle.current) clearTimeout(idle.current); idle.current = setTimeout(() => setSleeping(true), 45000); };
    const move = (event: MouseEvent) => {
      const eyes = eyeRef.current;
      if (eyes) { const rect = eyes.getBoundingClientRect(); const dx = event.clientX - (rect.left + rect.width / 2); const dy = event.clientY - (rect.top + rect.height / 2); const angle = Math.atan2(dy, dx); const radius = Math.min(3.2, Math.hypot(dx, dy) / 75); const transform = `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`; eyes.querySelectorAll<HTMLElement>("i").forEach((pupil) => { pupil.style.transform = transform; }); }
      resetIdle();
    };
    window.addEventListener("mousemove", move, { passive: true }); resetIdle();
    return () => { window.removeEventListener("mousemove", move); if (idle.current) clearTimeout(idle.current); };
  }, []);
  const say = () => { setBubble(quotes[Math.floor(Math.random() * quotes.length)]); window.setTimeout(() => setBubble(""), 4200); };
  return <div className={`reis-dock ${sleeping ? "is-sleeping" : ""}`}>
    {bubble && <div className="reis-bubble" role="status">{bubble}</div>}
    <button className={`reis-button ${flip ? "reis-spin" : ""}`} aria-label="Talk to Reis the navigator owl" onClick={() => { setSleeping(false); setFlip(!flip); say(); }}>
      <img src="/reis.webp" alt=""/><span className="reis-orbit" /><span className="reis-eyes" ref={eyeRef}><i /><i /></span>
      <span className="reis-beak" /><span className="reis-name">REIS</span>
    </button>
  </div>;
}

export function Portfolio() {
  const [active, setActive] = useState<ViewId>("home");
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [category, setCategory] = useState("All notes");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const selected = locations.find((place) => place.id === selectedPlace);
  const categories = useMemo(() => ["All notes", ...Array.from(new Set(papers.map((paper) => paper.category)))], []);
  const visiblePapers = papers.filter((paper) => category === "All notes" || paper.category === category);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    const capture = (event: Event) => { event.preventDefault(); setInstallPrompt(event); };
    window.addEventListener("beforeinstallprompt", capture);
    return () => window.removeEventListener("beforeinstallprompt", capture);
  }, []);
  const install = async () => { if (!installPrompt) return; await installPrompt.prompt(); setInstallPrompt(null); };
  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { window.location.href = `mailto:${profile.email}`; } };

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setFormStatus("");
    const form = event.currentTarget; const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result = await response.json();
      if (!response.ok) {
        if (result.code === "NOT_CONFIGURED") {
          const subject = encodeURIComponent(`Portfolio enquiry from ${String(values.name)}`);
          const body = encodeURIComponent(`${String(values.message)}\n\nFrom: ${String(values.name)} <${String(values.email)}>`);
          window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
          setFormStatus("Your email app is opening with the message ready to send.");
        } else throw new Error(result.error || "The message could not be sent.");
      } else { setFormStatus("Message sent. Thank you for reaching out."); form.reset(); }
    } catch (error) { setFormStatus(error instanceof Error ? error.message : "Something went wrong. Please use the email button above."); }
    finally { setSending(false); }
  }

  return <main className="site-shell">
    <div className="ocean-lines" aria-hidden="true" />
    <header className="topbar">
      <button className="wordmark" onClick={() => setActive("home")} aria-label="Call Me Drake home"><span className="brand-mark"><Icon name="compass" /></span><span>CALL ME <b>DRAKE</b><small>THE PERSONAL LOGBOOK OF ZOHAIB QAISER</small></span></button>
      <nav className="main-nav" aria-label="Main navigation">{nav.map((item) => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => setActive(item.id)}><span className="nav-roman">{item.roman}</span>{item.label}</button>)}</nav>
      {installPrompt && <button className="install-cta" onClick={install}>Install app <span>↓</span></button>}
      {!installPrompt && <span className="top-status"><i /> FIELD NOTES · 2026</span>}
    </header>

    <div className="section-indicator"><span>0{nav.findIndex((n) => n.id === active) + 1}</span><i />{nav.find((n) => n.id === active)?.label.toUpperCase()}</div>
    <div className="view-stage" key={active}>
      {active === "home" && <section className="hero-view">
        <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT DEVELOPER · POLICY RESEARCHER</p>
          <h1>{profile.tagline.split(" ").slice(0, 5).join(" ")}<br/><em>{profile.tagline.split(" ").slice(5).join(" ")}</em></h1>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions"><button className="button-gold" onClick={() => setActive("map")}>Trace my course <Icon name="arrow" /></button><button className="button-quiet" onClick={() => setActive("contact")}>Send a message <span>↗</span></button></div>
          <div className="metric-row">{profile.metrics.map((metric) => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}</div>
        </div>
        <div className="hero-art hero-photo-art"><div className="chart-stamp">ZOHAIB QAISER<br/><span>LAHORE · PAKISTAN</span></div><div className="portrait-frame"><img src="/zohaib-matchday.webp" alt="Zohaib Qaiser's shirt displayed in the Paris Saint-Germain locker room" fetchPriority="high"/><span className="portrait-corner portrait-top-left"/><span className="portrait-corner portrait-bottom-right"/><div className="portrait-caption"><b>THE GAME IS A GLOBAL LANGUAGE.</b><span>01 / ON THE FIELD</span></div></div><div className="photo-compass"><Icon name="compass"/></div><div className="chart-caption"><span>LEADERSHIP · SPORT · SERVICE</span><span>LAHORE → THE WORLD</span></div></div>
      </section>}

      {active === "map" && <section className="content-view map-view"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> LOGBOOK · 01</p><h1>Coordinates <em>of experience.</em></h1></div><p className="section-intro">Twenty-six-plus conferences, ten countries, four continents. A growing record of diplomacy, research, and work across borders.</p></div>
        <CoordinatesMap onSelect={setSelectedPlace}/>
        <div className="location-list">{locations.map((place,index) => <button key={place.id} className="location-row" onClick={() => setSelectedPlace(place.id)}><span className="row-number">0{index+1}</span><span className="row-city">{place.city}<small>{place.country}</small></span><span className="row-role">{place.role}</span><span className="row-arrow">↗</span></button>)}</div>
        {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedPlace(null)}><article className="place-modal" role="dialog" aria-modal="true" aria-label={`${selected.city} field log`} onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedPlace(null)} aria-label="Close">×</button><p className="eyebrow">FIELD LOG · {selected.country.toUpperCase()}</p><h2>{selected.city}<em>, {selected.country}</em></h2><p className="place-role">{selected.role}</p><h3>Contribution</h3><p>{selected.contribution}</p><h3>Why this course</h3><p>{selected.motivation}</p></article></div>}
      </section>}

      {active === "societies" && <section className="content-view"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> PEOPLE · PRACTICE · PLAY</p><h1>The societies <em>that shape us.</em></h1></div><p className="section-intro">Different arenas. The same instinct to build, compete, and show up for the team.</p></div><div className="society-grid">{societies.map((item,index) => <article className={`society-card society-${item.id}`} key={item.id}><div className="card-topline"><span>{item.eyebrow}</span><span>0{index+1} / 03</span></div><div className="society-emblem">{item.id === "programming" ? <Icon name="compass"/> : item.id === "esports" ? <span>✳</span> : <span>◈</span>}</div><p className="eyebrow">{item.accent}</p><h2>{item.title}</h2><p className="card-copy">{item.text}</p><div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{item.href && <a className="text-link" href={item.href} target="_blank" rel="noreferrer">{item.label}<Icon name="arrow"/></a>}</article>)}</div><div className="repo-note"><span className="repo-mark">⌘</span><p><b>Tadarak, built for people.</b><br/>Add your direct GitHub repository URL in <code>lib/content.ts</code> so visitors can explore the engine behind the project.</p>{profile.links.github ? <a href={profile.links.github} target="_blank" rel="noreferrer" className="button-quiet">GitHub repository ↗</a> : <span className="button-quiet">Repository link to add</span>}</div></section>}

      {active === "legal" && <section className="content-view"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> RESEARCH LIBRARY · 01</p><h1>Law, policy <em>& the public good.</em></h1></div><p className="section-intro">A working library of analytical deep-dives, case studies, and policy reviews. Add PDFs to the repository and list them here.</p></div><div className="credential-band"><div className="credential-lead"><span className="eyebrow">FIELD OF PRACTICE</span><b>Youth, peace &amp; human security.</b><p>UNICEF · UNITAR · UNSSC · Amnesty International</p></div><div className="credential-list">{credentials.slice(0, 4).map((item) => <div key={item.title}><b>{item.title}</b><span>{item.organization}</span></div>)}</div></div><div className="impact-note"><span>CLIMATE &amp; CIVIC ACTION</span><p>Greenpeace volunteer with the <b>“Protect the Oceans”</b> campaign; petition drives contributed to a global mobilization that secured 5.5 million additional supporters.</p><span>THINK TANK ENGAGEMENT · HUDSON INSTITUTE · ATLANTIC COUNCIL · FREEDOM HOUSE</span></div><div className="paper-controls"><span className="library-count">{String(visiblePapers.length).padStart(2,"0")} DOCUMENTS</span><div className="filter-list" role="group" aria-label="Filter papers by category">{categories.map((item) => <button className={category===item?"selected":""} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
        {visiblePapers.length ? <div className="paper-list">{visiblePapers.map((paper,index) => <article className="paper-row" key={`${paper.title}-${index}`}><span className="paper-index">{String(index+1).padStart(2,"0")}</span><div className="paper-meta"><span>{paper.category} · {paper.date}</span><h2>{paper.title}</h2><p>{paper.summary}</p></div><a className="paper-open" href={paper.pdf} target="_blank" rel="noreferrer">Read paper <Icon name="arrow"/></a></article>)}</div> : <div className="empty-library"><span className="empty-icon">⌑</span><h2>The shelves are ready.</h2><p>There are no papers in this category yet. Upload a PDF to <code>public/papers/</code> and add its title, category, summary, and URL to <code>papers</code> in <code>lib/content.ts</code>.</p><div className="filter-hint">CATEGORIES TO USE <span>#DisasterReduction</span><span>#HumanRights</span><span>#MaritimeLaw</span></div></div>}
      </section>}

      {active === "contact" && <section className="content-view contact-view"><div className="contact-left"><p className="eyebrow"><span className="eyebrow-line" /> COMMUNICATION BAY · OPEN CHANNEL</p><h1>Have a mission <em>in mind?</em></h1><p className="contact-lead">For admissions, thoughtful technical questions, or a project worth building together — my inbox is open.</p><button className="email-copy" onClick={copyEmail}><span className="email-icon">✉</span><span><small>WRITE DIRECTLY</small><b>{profile.email}</b></span><span className="copy-label">{copied ? "COPIED ✓" : "COPY ↗"}</span></button><div className="social-ledger"><span>THE SOCIAL LEDGER</span><div><a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X profile">X</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">in</a><a href={profile.links.facebook} target="_blank" rel="noreferrer" aria-label="Facebook profile">f</a></div></div></div>
        <form className="contact-form" onSubmit={submitContact}><div className="form-title"><span>01 — SEND A MESSAGE</span><span>REPLY WHEN I CAN</span></div><label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="How should I address you?"/></label><label>Your email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"/></label><label>Your message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Tell me a little about it…"/></label><div className="hp-field" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div><button className="button-gold submit-button" disabled={sending}>{sending ? "Sending…" : "Send message"}<Icon name="arrow"/></button><p className="form-status" aria-live="polite">{formStatus || "Your message is sent securely when delivery is configured."}</p><p className="privacy-note">Your details are used only to reply to this message.</p></form>
      </section>}
    </div>

    <footer className="site-footer"><span>© {new Date().getFullYear()} · ZOHAIB QAISER</span><span className="footer-compass"><Icon name="compass"/> BUILT TO FIND THE WAY</span><button onClick={() => setActive("home")}>BACK TO THE BEGINNING ↑</button></footer>
    <Reis />
  </main>;
}
