"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import {
  credentials,
  drakeNarrative,
  footballMilestones,
  historicalFigures,
  locations,
  paperSlug,
  papers,
  paperCategories,
  profile,
  serviceOffers,
  reconHighlights,
  reconLoadout,
  societies,
  type Paper,
  type ViewId
} from "@/lib/content";

const nav: { id: ViewId; label: string; roman: string }[] = [
  { id: "home", label: "Home", roman: "I" },
  { id: "services", label: "Services I offer", roman: "II" },
  { id: "societies", label: "Societies", roman: "III" },
  { id: "legal", label: "Legal & Policy", roman: "IV" },
  { id: "hall", label: "Hall of Fame", roman: "V" },
  { id: "contact", label: "Contact", roman: "VI" }
];

const routeForView: Record<ViewId, string> = {
  home: "/",
  services: "/services",
  map: "/experience",
  societies: "/societies",
  legal: "/research",
  hall: "/hall-of-fame",
  contact: "/contact"
};

const quotes = [
  "A good route begins with a better question.",
  "Tadarak has zero ads. A little peace at sea.",
  "The map is not the voyage, Captain.",
  "Keep your compass. Change your course when the facts do."
];

const digitalProducts = [
  { number: "01", title: "Economics Companion", detail: "Cambridge GCE Economics syllabus", domain: "faiconomics.vercel.app", href: "https://faiconomics.vercel.app" },
  { number: "02", title: "Tadarak Qadah Tracker", detail: "Track Qadah fasts with Tadarak", domain: "tadarak-app.vercel.app", href: "https://tadarak-app.vercel.app" },
  { number: "03", title: "Penzo Mart", detail: "Visit the Penzo Mart storefront", domain: "penzo-lovat.vercel.app", href: "https://penzo-lovat.vercel.app" }
];

function Icon({ name }: { name: string }) {
  if (name === "arrow") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
  if (name === "briefcase") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="1"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></svg>;
  if (name === "compass") return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="m20.8 11.2-3.4 7.4-7.4 3.4 3.4-7.4z"/><circle cx="16" cy="16" r="1"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19c5-8 11-8 16 0M6 14c4-5 8-5 12 0M9 9c2-2 4-2 6 0"/><circle cx="12" cy="5" r="1"/></svg>;
}

function CoordinatesMap({ onSelect }: { onSelect: (id: string) => void }) {
  const point = (lat: number, lon: number) => ({
    x: ((lon + 180) / 360) * 900,
    y: 56 + ((82 - lat) / 140) * 360
  });

  return <div className="map-frame">
    <div className="map-topline"><span>INTERNATIONAL CONFERENCE CIRCUIT</span><span className="map-live"><i /> {String(locations.length).padStart(2, "0")} COORDINATES MARKED</span></div>
    <svg className="world-map" viewBox="0 0 900 416" role="img" aria-label="World map with conference locations">
      <defs>
        <pattern id="grid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#d4af37" strokeOpacity=".07" strokeWidth=".6"/></pattern>
        <radialGradient id="sea"><stop stopColor="#153040"/><stop offset="1" stopColor="#0c1720"/></radialGradient>
      </defs>
      <rect width="900" height="416" fill="url(#sea)"/><rect width="900" height="416" fill="url(#grid)"/>
      <g fill="#18302f" stroke="#b89638" strokeOpacity=".48" strokeWidth="1.2">
        <path d="m71 91 38-24 40 4 21 16 41-1 22 20-14 18-31 7-12 24-28 1-9 22-34 3-9-25-22-12-21-25 9-28 18-12zm91 73 30 12 18 29-9 38-23 28-8 45-23 30-13-14 2-41-14-28 14-28-5-37 20-34zm102-92 34-19 47 4 24 21-6 21-38 4-19 17-37-10-22-20zm114 5 41-15 65 5 39 18 42 1 18 16 49-9 31 20-8 16-51 0-18 14-44-6-21 18-28-5-20-31-34-1-17-23-33 2-24-15zm87 77 31-13 40 12 9 25-16 32-23 14-6 31-29 14-25-29-17-39 15-28zm132-46 24-10 28 13 9 23-20 13-27-10zm-58 138 40-13 36 19 6 22-33 18-34-14z"/>
        <path d="m695 92 36-18 40 5 26 19-10 17-32 2-23 15-33-9z"/>
      </g>
      {/* The base illustration is a decorative chart; these subtle shore extensions align it with the true WGS84 city coordinates. */}
      <g className="map-shoreline-corrections" fill="#18302f" stroke="#b89638" strokeOpacity=".48" strokeWidth="1.2">
        <path d="M176 126C196 125 211 131 228 139C243 146 256 153 267 157C276 161 280 166 271 171C262 175 250 171 237 167C219 162 198 160 176 155Z"/>
        <path d="M505 145C517 140 530 141 542 147C553 153 562 161 571 171L580 183 576 192 565 188 555 177 542 170 529 165 515 160Z"/>
        <path d="M536 158C550 151 563 155 573 165C582 175 591 188 596 200C599 209 592 219 582 221C570 216 562 206 556 196C549 184 541 171 536 158Z"/>
        <path d="M620 149C634 152 647 160 655 171C663 182 662 195 653 207C645 199 640 188 633 179C626 170 620 160 620 149Z"/>
        <path d="M654 118C676 115 698 120 719 130C739 139 755 150 769 160C780 168 786 176 777 181C766 181 759 172 749 165C737 157 724 154 711 148C692 142 677 136 665 129Z"/>
      </g>
      <g className="map-lines"><path d="M0 208H900M450 0V416"/><ellipse cx="450" cy="208" rx="310" ry="100"/><ellipse cx="450" cy="208" rx="150" ry="205"/></g>
      {locations.map((item) => {
        const p = point(item.coordinates[0], item.coordinates[1]);
        return <g key={item.id} className="map-pin" role="button" tabIndex={0} aria-label={`Show ${item.city}, ${item.country}`} onClick={() => onSelect(item.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") onSelect(item.id); }}>
          <circle className="pin-ring" cx={p.x} cy={p.y} r="13"/><circle className="pin-dot" cx={p.x} cy={p.y} r="4"/><text x={p.x + 13} y={p.y - 10}>{item.city.toUpperCase()}</text>
        </g>;
      })}
    </svg>
    <div className="map-legend"><span><b className="legend-dot" /> Conference / mission coordinates</span><span>Select a pin to read the conference note</span></div>
  </div>;
}

function Reis() {
  const eyeRef = useRef<HTMLSpanElement>(null);
  const [sleeping, setSleeping] = useState(false);
  const [bubble, setBubble] = useState("");
  const [flip, setFlip] = useState(false);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const resetIdle = () => {
      setSleeping(false);
      if (idle.current) clearTimeout(idle.current);
      idle.current = setTimeout(() => setSleeping(true), 45000);
    };
    const move = (event: MouseEvent) => {
      const eyes = eyeRef.current;
      if (eyes) {
        eyes.querySelectorAll<HTMLElement>("i span").forEach((pupil) => {
          const eye = pupil.parentElement;
          if (!eye) return;
          const rect = eye.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          const angle = Math.atan2(dy, dx);
          const radius = Math.min(2.25, Math.hypot(dx, dy) / 85);
          pupil.style.transform = `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`;
        });
      }
      resetIdle();
    };
    window.addEventListener("mousemove", move, { passive: true });
    resetIdle();
    return () => { window.removeEventListener("mousemove", move); if (idle.current) clearTimeout(idle.current); };
  }, []);

  const say = () => {
    setBubble(quotes[Math.floor(Math.random() * quotes.length)]);
    window.setTimeout(() => setBubble(""), 4200);
  };

  return <div className={`reis-dock ${sleeping ? "is-sleeping" : ""}`}>
    {bubble && <div className="reis-bubble" role="status">{bubble}</div>}
    <button className={`reis-button ${flip ? "reis-spin" : ""}`} aria-label="Talk to Reis the navigator owl" onClick={() => { setSleeping(false); setFlip(!flip); say(); }}>
      <img src="/reis.webp" alt=""/><span className="reis-orbit"/><span className="reis-eyes" ref={eyeRef} aria-hidden="true"><i><span/></i><i><span/></i></span>
      <span className="reis-beak"/><span className="reis-name">REIS</span>
    </button>
  </div>;
}

export function Portfolio({ initialView = "home" }: { initialView?: ViewId }) {
  const [active, setActive] = useState<ViewId>(initialView);
  useEffect(() => setActive(initialView), [initialView]);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);
  const [category, setCategory] = useState("All notes");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [productsOpen, setProductsOpen] = useState(false);
  const productsWidgetRef = useRef<HTMLDivElement>(null);
  const selected = locations.find((place) => place.id === selectedPlace);
  const categories = useMemo(() => ["All notes", ...paperCategories], []);
  const visiblePapers = papers.filter((paper) => category === "All notes" || paper.category === category);
  const selectedServiceNames = serviceOffers.filter((offer) => selectedServices.includes(offer.id)).map((offer) => offer.title);
  const quoteBody = `Hello Zohaib,\n\nI am interested in getting a budget quote for the following selected service(s):\n${selectedServiceNames.map((name) => `- ${name}`).join("\n")}\n\nMy Details:\n- Name: (Optional)\n- Email / Contact: (Optional)\n- Project Message / Details: (Optional)`;
  const quoteMailto = `mailto:${profile.email}?subject=${encodeURIComponent("Project Inquiry / Budget Quote Request - Drake Digital Labs")}&body=${encodeURIComponent(quoteBody)}`;
  const toggleService = (id: string) => setSelectedServices((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const navActiveView: ViewId = active === "map" ? "home" : active;
  const activeNavItem = nav.find((item) => item.id === navActiveView);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    const capture = (event: Event) => { event.preventDefault(); setInstallPrompt(event); };
    window.addEventListener("beforeinstallprompt", capture);
    return () => window.removeEventListener("beforeinstallprompt", capture);
  }, []);

  useEffect(() => {
    if (!selectedPlace && !selectedPaper && !productsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPlace(null);
        setSelectedPaper(null);
        if (productsOpen) {
          setProductsOpen(false);
          window.requestAnimationFrame(() => document.getElementById("digital-products-trigger")?.focus());
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPlace, selectedPaper, productsOpen]);

  useEffect(() => {
    if (!productsOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !productsWidgetRef.current?.contains(event.target)) setProductsOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [productsOpen]);

  const install = async () => { if (!installPrompt) return; await installPrompt.prompt(); setInstallPrompt(null); };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setFormStatus("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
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
      <Link className="wordmark" href="/" aria-label="Call Me Drake home">
        <span className="brand-mark"><img src="/icon.svg" alt=""/></span>
        <span>CALL ME <b>DRAKE</b><small>THE PERSONAL LOGBOOK OF ZOHAIB QAISER</small></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {nav.map((item) => <Link key={item.id} href={routeForView[item.id]} className={navActiveView === item.id ? "active" : ""} aria-current={navActiveView === item.id ? "page" : undefined}><span className="nav-roman">{item.roman}</span>{item.label}</Link>)}
      </nav>
      {installPrompt && <button className="install-cta" onClick={install}>Install app <span>↓</span></button>}
      {!installPrompt && <span className="top-status"><i/> FIELD NOTES · 2026</span>}
    </header>

    <div className="section-indicator"><span>0{nav.findIndex((item) => item.id === navActiveView) + 1}</span><i/>{active === "map" ? "EXPERIENCE MAP" : activeNavItem?.label.toUpperCase()}</div>
    <div className="view-stage" key={active}>
      {active === "home" && <section className="hero-view">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT DEVELOPER · POLICY RESEARCHER</p>
          <h1>{profile.tagline.split(" ").slice(0, 5).join(" ")}<br/><em>{profile.tagline.split(" ").slice(5).join(" ")}</em></h1>
          <p className="hero-description">{profile.introduction}</p>
          <a className="award-note" href="https://www.harvardmun.org/" target="_blank" rel="noopener noreferrer" aria-label="Harvard IRC official distinction for HMUN Online 2026 Wave II. Open the official Harvard Model United Nations website in a new tab.">
            <img className="award-note-logo" src="/harvard-mun-official-logo.png" alt="" aria-hidden="true"/>
            <div className="award-note-copy">
              <p className="award-note-kicker">AWARDED WAVE II</p>
              <h2>HARVARD IRC · OFFICIAL DISTINCTION</h2>
              <p>Selected by the Harvard International Relations Council Secretariat for financial aid following review of my submitted documentation and demonstrated financial need.</p>
            </div>
          </a>
          <div className="hero-actions"><Link className="button-gold" href="/experience">Trace my course <Icon name="arrow"/></Link><Link className="button-quiet" href="/contact">Send a message <span>↗</span></Link></div>
          <div className="hero-secondary-actions">
            <Link className="client-cta" href="/services"><Icon name="briefcase"/>Are You a Client??</Link>
            <div className="products-widget" ref={productsWidgetRef}>
              <button id="digital-products-trigger" className="products-trigger" type="button" aria-expanded={productsOpen} aria-controls="digital-products-panel" onClick={() => setProductsOpen((open) => !open)}>
                <span>See my digital products</span><span className="products-count">03 PRODUCTS</span><Icon name="arrow"/>
              </button>
              {productsOpen && <div className="products-panel" id="digital-products-panel" role="region" aria-label="Digital products">
                <div className="products-panel-header">
                  <div><p className="products-panel-eyebrow">THE DIGITAL SHELF · 03</p><h2>Find your next useful tool.</h2></div>
                  <button className="products-close" type="button" aria-label="Close digital products" onClick={() => setProductsOpen(false)}>×</button>
                </div>
                <div className="products-list">
                  {digitalProducts.map((product) => <a className="product-link" key={product.href} href={product.href} target="_blank" rel="noopener noreferrer">
                    <span className="product-index">{product.number}</span>
                    <span className="product-copy"><strong>{product.title}</strong><small>{product.detail}</small><small className="product-domain">{product.domain}</small></span>
                    <span className="product-arrow" aria-hidden="true">↗</span>
                  </a>)}
                </div>
              </div>}
            </div>
          </div>
          <div className="metric-row">{profile.metrics.map((metric) => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}</div>
        </div>
        <div className="hero-art hero-photo-art"><div className="chart-stamp">ZOHAIB QAISER<br/><span>LAHORE · PAKISTAN</span></div><div className="portrait-frame"><img src="/zohaib-matchday.webp" alt="Zohaib Qaiser's shirt displayed in the Paris Saint-Germain locker room" fetchPriority="high"/><span className="portrait-corner portrait-top-left"/><span className="portrait-corner portrait-bottom-right"/><div className="portrait-caption"><b>What are your choices when someone puts a gun to your head? You take the gun, or you pull out a bigger one. <em>Or, you call their bluff</em></b><span>01 / ON THE FIELD</span></div></div><div className="photo-compass"><Icon name="compass"/></div><div className="chart-caption"><span>LEADERSHIP · SPORT · SERVICE</span><span>LAHORE → THE WORLD</span></div></div>
      </section>}

      {active === "services" && <section className="content-view services-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> DRAKE DIGITAL LABS · CLIENT SERVICES</p><h1>Services I <em>offer.</em></h1></div><p className="services-intro">Select the service areas that match your project. Your selections will be included in a ready-to-send quote request.</p></div>
        <div className="services-grid" role="group" aria-label="Select one or more services">
          {serviceOffers.map((offer, index) => {
            const isSelected = selectedServices.includes(offer.id);
            return <button key={offer.id} type="button" className={`service-option ${isSelected ? "is-selected" : ""}`} aria-pressed={isSelected} onClick={() => toggleService(offer.id)}>
              <span className="service-option-top"><span>0{index + 1} / 04</span><span>{isSelected ? "SELECTED" : "SERVICE"}</span></span>
              <span className="service-check" aria-hidden="true">✓</span>
              <h2>{offer.title}</h2><p>{offer.description}</p>
            </button>;
          })}
        </div>
        <div className="services-quote-row">
          <p><b>{selectedServices.length ? `${selectedServices.length} service${selectedServices.length === 1 ? "" : "s"} selected.` : "Choose a service to begin."}</b><br/>Your selected services will be listed in a pre-filled email draft.</p>
          {selectedServices.length > 0 && <a className="button-gold" href={quoteMailto}>Get Budget Quote <Icon name="arrow"/></a>}
        </div>
      </section>}

      {active === "map" && <section className="content-view map-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> LOGBOOK · 01</p><h1>Coordinates <em>of experience.</em></h1></div><p className="section-intro">Twenty-six-plus conferences, ten countries, four continents. A growing record of diplomacy, research, and work across borders.</p></div>
        <CoordinatesMap onSelect={setSelectedPlace}/>
        <div className="location-list">{locations.map((place, index) => <button key={place.id} className="location-row" onClick={() => setSelectedPlace(place.id)}><span className="row-number">{String(index + 1).padStart(2, "0")}</span><span className="row-city">{place.city}<small>{place.country}</small></span><span className="row-role">{place.role}</span><span className="row-arrow">↗</span></button>)}</div>
        {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedPlace(null)}><article className="place-modal" role="dialog" aria-modal="true" aria-label={`${selected.city}, ${selected.country} conference note`} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedPlace(null)} aria-label="Close">×</button><p className="eyebrow">{selected.city.toUpperCase()} · {selected.country.toUpperCase()}</p><h2>{selected.city}<em>, {selected.country}</em></h2><p className="place-role">{selected.role}</p><h3>Contribution</h3><p>{selected.contribution}</p><h3>Diplomatic focus</h3><p>{selected.context}</p></article></div>}
      </section>}

      {active === "societies" && <section className="content-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> PEOPLE · PRACTICE · PLAY</p><h1>The societies <em>that shape us.</em></h1></div><p className="section-intro">Different arenas. The same instinct to build, compete, and show up for the team.</p></div>
        <div className="society-grid">{societies.map((item, index) => <article className={`society-card society-${item.id}`} key={item.id}><div className="card-topline"><span>{item.eyebrow}</span><span>0{index + 1} / 03</span></div><div className="society-emblem">{item.id === "programming" ? <Icon name="compass"/> : item.id === "esports" ? <span>✳</span> : <span>◈</span>}</div><p className="eyebrow">{item.accent}</p><h2>{item.title}</h2><p className="card-copy">{item.text}</p><div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{item.href && <a className="text-link" href={item.href} target="_blank" rel="noreferrer">{item.label}<Icon name="arrow"/></a>}</article>)}</div>
        <section className="milestone-panel" aria-labelledby="football-milestones-title"><div className="panel-heading"><p className="eyebrow">FOOTBALL · CLUB & INTERNATIONAL OPPORTUNITIES</p><h2 id="football-milestones-title">A record of <em>opportunity.</em></h2></div><ul className="milestone-list">{footballMilestones.map((milestone) => <li key={milestone}><span className="milestone-mark">✦</span><span>{milestone}</span></li>)}</ul></section>
        <section className="loadout-panel" aria-labelledby="recon-loadout-title"><div className="loadout-heading"><div><p className="eyebrow">ESPORTS · PRECISION MARKSMANSHIP</p><h2 id="recon-loadout-title">VS Recon <em>loadout.</em></h2></div><p>One shot, one kill: a long-range build tuned for decisive aim, fast follow-up handling, and high bullet velocity.</p></div><div className="loadout-list">{reconLoadout.map((part, index) => <article className="loadout-item" key={part.slot}><span className="loadout-index">0{index + 1}</span><div><span className="loadout-slot">{part.slot}</span><h3>{part.name}</h3><p>{part.effect}</p></div></article>)}</div><div className="loadout-highlights"><span>BUILD HIGHLIGHTS</span>{reconHighlights.map((highlight) => <b key={highlight}>{highlight}</b>)}</div></section>
      </section>}

      {active === "legal" && <section className="content-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> RESEARCH LIBRARY · 01</p><h1>Law, policy <em>& the public good.</em></h1></div><p className="section-intro">A read-only library of research papers and policy briefs. Open a title to read its full PDF.</p></div>
        <a className="columnist-link" href="https://www.pakistantoday.com.pk/author/cmu0368is016pmsi7x1z9t9b1" target="_blank" rel="noopener noreferrer"><strong>Columnist in Pakistan Today</strong><span aria-hidden="true">↗</span></a>
        <div className="credential-band"><div className="credential-lead"><span className="eyebrow">FIELD OF PRACTICE</span><b>Youth, peace &amp; human security.</b><p>UNICEF · UNITAR · UNSSC · Amnesty International</p></div><div className="credential-list">{credentials.slice(0, 4).map((item) => <div key={item.title}><b>{item.title}</b><span>{item.organization}</span></div>)}</div></div>
        <div className="impact-note"><span>CLIMATE &amp; CIVIC ACTION</span><p>Greenpeace volunteer with the <b>“Protect the Oceans”</b> campaign; petition drives contributed to a global mobilization that secured 5.5 million additional supporters.</p><span>THINK TANK ENGAGEMENT · HUDSON INSTITUTE · ATLANTIC COUNCIL · FREEDOM HOUSE</span></div>
        <div className="paper-controls"><span className="library-count">{String(visiblePapers.length).padStart(2, "0")} DOCUMENTS</span><div className="filter-list" role="group" aria-label="Filter papers by category">{categories.map((item) => <button type="button" className={category === item ? "selected" : ""} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
        {visiblePapers.length ? <div className="paper-list">{visiblePapers.map((paper, index) => <article className="paper-row" key={`${paper.title}-${index}`}><span className="paper-index">{String(index + 1).padStart(2, "0")}</span><div className="paper-meta"><span>{paper.category} · {paper.date}</span><h2>{paper.title}</h2><p>{paper.summary}</p></div><div className="paper-cta"><Link className="paper-open" href={`/research/${paperSlug(paper)}`}>Read Full PDF / Policy Brief <Icon name="arrow"/></Link><button className="paper-preview" type="button" onClick={() => setSelectedPaper(paper)}>Quick preview</button></div></article>)}</div> : <div className="empty-library"><span className="empty-icon">⌑</span><h2>No briefs have been published yet.</h2><p>The reading room is quiet for now. Published research papers and policy briefs will appear here when available.</p><div className="filter-hint">LIBRARY CATEGORIES {paperCategories.map((item) => <span key={item}>{item}</span>)}</div></div>}
        {selectedPaper && <div className="modal-backdrop paper-backdrop" role="presentation" onClick={() => setSelectedPaper(null)}><section className="paper-modal" role="dialog" aria-modal="true" aria-label={`Reading ${selectedPaper.title}`} onClick={(event) => event.stopPropagation()}><header className="paper-modal-header"><div><p className="eyebrow">{selectedPaper.category} · {selectedPaper.date}</p><h2>{selectedPaper.title}</h2></div><div className="paper-modal-actions"><a href={selectedPaper.pdf} target="_blank" rel="noreferrer">Open PDF ↗</a><button className="modal-close" onClick={() => setSelectedPaper(null)} aria-label="Close reader">×</button></div></header><iframe className="paper-viewer" src={`${selectedPaper.pdf}#toolbar=0&navpanes=0`} title={`PDF reader: ${selectedPaper.title}`}/></section></div>}
      </section>}

      {active === "hall" && <section className="content-view hall-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> HISTORY · NAVIGATION · INSPIRATION</p><h1>Hall of Fame <em>& the name Drake.</em></h1></div><p className="section-intro">Four figures whose lives crossed strategy, exploration, and command of the sea.</p></div>
        <div className="figure-grid">{historicalFigures.map((figure, index) => <article className="figure-card" key={figure.name}><div className="figure-topline"><span>0{index + 1} · MARITIME LEGACY</span><span>✦</span></div><p className="figure-epithet">{figure.epithet}</p><h2>{figure.name}</h2><p>{figure.text}</p><span className="figure-rule"/></article>)}</div>
        <section className="drake-story"><p className="eyebrow">THE NAME · DRAKE</p><h2>A course of <em>bold exploration.</em></h2><blockquote><span>“{drakeNarrative.slice(0, drakeNarrative.indexOf(", I adopted"))},</span><span>I adopted{drakeNarrative.split(", I adopted")[1]}”</span></blockquote></section>
      </section>}

      {active === "contact" && <section className="content-view contact-view"><div className="contact-left"><p className="eyebrow"><span className="eyebrow-line"/> COMMUNICATION BAY · OPEN CHANNEL</p><h1>Have a mission <em>in mind?</em></h1><p className="contact-lead">For admissions, thoughtful technical questions, or a project worth building together — my inbox is open.</p><button className="email-copy" onClick={copyEmail}><span className="email-icon">✉</span><span><small>WRITE DIRECTLY</small><b>{profile.email}</b></span><span className="copy-label">{copied ? "COPIED ✓" : "COPY ↗"}</span></button><div className="social-ledger"><span>THE SOCIAL LEDGER</span><div><a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X profile">X</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">in</a><a href={profile.links.facebook} target="_blank" rel="noreferrer" aria-label="Facebook profile">f</a></div></div></div>
        <form className="contact-form" onSubmit={submitContact}><div className="form-title"><span>01 — SEND A MESSAGE</span><span>REPLY WHEN I CAN</span></div><label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="How should I address you?"/></label><label>Your email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"/></label><label>Your message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Tell me a little about it…"/></label><div className="hp-field" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div><button className="button-gold submit-button" disabled={sending}>{sending ? "Sending…" : "Send message"}<Icon name="arrow"/></button><p className="form-status" aria-live="polite">{formStatus || "Your message is sent securely when delivery is configured."}</p><p className="privacy-note">Your details are used only to reply to this message.</p></form>
      </section>}
    </div>

    <SiteFooter />
    <Reis />
  </main>;
}
