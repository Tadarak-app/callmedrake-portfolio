"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { SiteFooter } from "@/components/site-footer";
import { HallOfFameScene } from "@/components/hall-of-fame-scene";
import { DrakeStory } from "@/components/drake-story";
import { SocietiesExperience } from "@/components/societies-experience";
import { RadarTransition } from "@/components/radar-transition";
import {
  credentials,
  locations,
  paperSlug,
  papers,
  profile,
  serviceOffers,
  type Paper,
  type ViewId
} from "@/lib/content";

const nav: { id: ViewId; label: string; roman: string }[] = [
  { id: "home", label: "Home", roman: "I" },
  { id: "services", label: "Services", roman: "II" },
  { id: "societies", label: "Societies", roman: "III" },
  { id: "legal", label: "Research", roman: "IV" },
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
  { number: "03", title: "Penzo Mart", detail: "Visit the Penzo Mart storefront", domain: "penzo-lovat.vercel.app", href: "https://penzo-lovat.vercel.app" },
  { number: "04", title: "Vista Royal", detail: "Pakistani boutique fashion for the modern woman", domain: "vista-royal.vercel.app", href: profile.links.vistaRoyal }
];

function Icon({ name }: { name: string }) {
  if (name === "arrow") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
  if (name === "briefcase") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="1"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></svg>;
  if (name === "compass") return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="m20.8 11.2-3.4 7.4-7.4 3.4 3.4-7.4z"/><circle cx="16" cy="16" r="1"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19c5-8 11-8 16 0M6 14c4-5 8-5 12 0M9 9c2-2 4-2 6 0"/><circle cx="12" cy="5" r="1"/></svg>;
}

const CoordinatesMap = dynamic(
  () => import("@/components/coordinates-map").then((module) => module.CoordinatesMap),
  {
    ssr: false,
    loading: () => <div className="map-frame map-frame-loading">
      <div className="map-topline"><span>WORLD MAP · OPENSTREETMAP</span><span className="map-live">LOADING</span></div>
      <div className="map-loading" role="status">Loading the real-world conference map…</div>
    </div>
  }
);

function PlaceModal({ place, onClose }: { place: (typeof locations)[number]; onClose: () => void }) {
  if (typeof document === "undefined") return null;

  return createPortal(<div className="modal-backdrop place-detail-backdrop" role="presentation" onClick={onClose}>
    <article className="place-modal place-modal-fullscreen" role="dialog" aria-modal="true" aria-labelledby="place-detail-title" onClick={(event) => event.stopPropagation()}>
      <button className="modal-close" type="button" onClick={onClose} aria-label="Close conference details">×</button>
      <div className="place-card-kicker"><span>CONFERENCE RECORD · {place.country.toUpperCase()}</span><span>{place.id === "hmun-online-2026" ? "ONLINE · HARVARD REFERENCE" : "MUN FIELD NOTE"}</span></div>
      <p className="eyebrow">{place.city.toUpperCase()} · {place.country.toUpperCase()}</p>
      <h2 id="place-detail-title">{place.city}<em>, {place.country}</em></h2>
      {place.id === "hmun-online-2026" && <p className="place-online-note">HARVARD MUN ONLINE 2026 · VIRTUAL CONFERENCE · HARVARD YARD, CAMBRIDGE REFERENCE PIN</p>}
      <p className="place-role">{place.role}</p>
      <div className="place-modal-details">
        <section><h3>Contribution</h3><p>{place.contribution}</p></section>
        <section><h3>Diplomatic focus</h3><p>{place.context}</p></section>
      </div>
      <p className="place-card-footer">Press Escape or click outside the card to return to the map.</p>
    </article>
  </div>, document.body);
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
  const router = useRouter();
  const [active, setActive] = useState<ViewId>(initialView);
  useEffect(() => setActive(initialView), [initialView]);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);
  const [category, setCategory] = useState("All notes");
  const [paperSearch, setPaperSearch] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [productsOpen, setProductsOpen] = useState(false);
  const [mapRadarActive, setMapRadarActive] = useState(false);
  const productsWidgetRef = useRef<HTMLDivElement>(null);
  const selected = locations.find((place) => place.id === selectedPlace);
  const categories = useMemo(() => ["All notes", ...Array.from(new Set(papers.map((paper) => paper.category)))], []);
  const visiblePapers = papers.filter((paper) => {
    const matchesCategory = category === "All notes" || paper.category === category;
    const query = paperSearch.trim().toLocaleLowerCase();
    const matchesSearch = !query || `${paper.title} ${paper.category} ${paper.summary} ${paper.date}`.toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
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
  const completeMapRadar = useCallback(() => {
    setMapRadarActive(false);
    router.push("/experience");
  }, [router]);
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
              <h2>HARVARD MUN ONLINE 2026 · WAVE II</h2>
              <p>Selected by the Harvard International Relations Council Secretariat for financial aid following review of my submitted documentation and demonstrated financial need.</p>
            </div>
          </a>
          <div className="hero-actions"><button className="map-cta-button" type="button" onClick={() => setMapRadarActive(true)} aria-label="Explore the interactive map of my 27-plus Model UN conferences">
            <span className="map-cta-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4a18 18 0 0 1 0 24M16 4a18 18 0 0 0 0 24M7.5 8.5c5.7 3.6 11.3 3.6 17 0M7.5 23.5c5.7-3.6 11.3-3.6 17 0"/></svg></span>
            <span className="map-cta-copy"><strong>Map my MUNs</strong><small>Explore the interactive conference globe</small></span>
            <span className="map-cta-stat"><b>27+</b><small>MUNs</small><Icon name="arrow"/></span>
          </button></div>
          <p className="map-record-link"><Link href="/experience">Read the public conference field notes</Link></p>
          <div className="hero-secondary-actions">
            <Link className="client-cta" href="/services"><Icon name="briefcase"/>Are You a Client??</Link>
            <div className="products-widget" ref={productsWidgetRef}>
              <button id="digital-products-trigger" className="products-trigger" type="button" aria-expanded={productsOpen} aria-controls="digital-products-panel" onClick={() => setProductsOpen((open) => !open)}>
                <span>See my digital products</span><span className="products-count">04 PRODUCTS</span><Icon name="arrow"/>
              </button>
              {productsOpen && <div className="products-panel" id="digital-products-panel" role="region" aria-label="Digital products">
                <div className="products-panel-header">
                  <div><p className="products-panel-eyebrow">THE DIGITAL SHELF · 04</p><h2>Find your next useful tool.</h2></div>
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
          <details className="product-text-index" id="digital-products-index">
            <summary>Read the public digital product directory</summary>
            <ul>{digitalProducts.map((product) => <li key={product.href}><a href={product.href} target="_blank" rel="noopener noreferrer"><strong>{product.title}</strong> — {product.detail} ({product.domain})</a></li>)}</ul>
          </details>
          <div className="metric-row">{profile.metrics.map((metric) => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}</div>
        </div>
        <div className="hero-art hero-photo-art"><div className="chart-stamp">ZOHAIB QAISER<br/><span>LAHORE · PAKISTAN</span></div><div className="portrait-frame"><img src="/zohaib-matchday.webp" alt="Zohaib Qaiser's shirt displayed in the Paris Saint-Germain locker room" fetchPriority="high"/><span className="portrait-corner portrait-top-left"/><span className="portrait-corner portrait-bottom-right"/><div className="portrait-caption"><b>What are your choices when someone puts a gun to your head? You take the gun, or you pull out a bigger one. <em>Or, you call their bluff</em></b><span>01 / ON THE FIELD</span></div></div><div className="photo-compass"><Icon name="compass"/></div><div className="chart-caption"><span>LEADERSHIP · SPORT · SERVICE</span><span>LAHORE → THE WORLD</span></div></div>
        <section className="home-research-index" id="featured-research" aria-labelledby="featured-research-title">
          <div className="home-research-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line"/> RESEARCH &amp; PUBLIC WRITING</p>
              <h2 id="featured-research-title">Research and articles</h2>
              <p className="home-research-intro">Policy articles by Zohaib Qaiser (Drake Qaiser), alongside a separately sourced MMUN 2026 simulation document.</p>
            </div>
            <Link className="home-research-library" href="/research">Browse the full research library <Icon name="arrow"/></Link>
          </div>
          <div className="home-research-grid">
            {papers.map((paper) => {
              const paperUrl = `/research/${paperSlug(paper)}`;
              return <article className="home-research-card" key={paperSlug(paper)}>
                <p className="home-research-category">{paper.category} · {paper.date}</p>
                <h3><Link href={paperUrl}>{paper.title}</Link></h3>
                <p className="home-research-byline">{paper.author ? `By ${paper.author} (Drake Qaiser)` : `Source: ${paper.source ?? "Model United Nations simulation"}`}</p>
                <p className="home-research-summary">{paper.summary}</p>
                <Link className="home-research-read" href={paperUrl}>Read the full text <Icon name="arrow"/></Link>
              </article>;
            })}
          </div>
        </section>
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
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> LOGBOOK · 01</p><h1>Coordinates <em>of experience.</em></h1></div><p className="section-intro">Twenty-seven-plus Model UN conferences, including Harvard MUN Online 2026 (HMUN Wave II), across ten countries and four continents. The map shows real city-centre points; HMUN Online is pinned at Harvard Yard only as a Cambridge reference.</p></div>
        <CoordinatesMap onSelect={setSelectedPlace}/>
        <div className="location-list">{locations.map((place, index) => <button key={place.id} className="location-row" onClick={() => setSelectedPlace(place.id)}><span className="row-number">{String(index + 1).padStart(2, "0")}</span><span className="row-city">{place.city}<small>{place.country}</small></span><span className="row-role">{place.role}</span><span className="row-arrow">↗</span></button>)}</div>
        <section className="conference-text-index" aria-labelledby="conference-text-index-title">
          <h2 id="conference-text-index-title">Conference field notes</h2>
          <p>This page includes 12 mapped city-level notes from a record of 27+ Model UN conferences. They are selected location notes, not a claim that every conference took place in a different city. See the <a href={profile.links.mymun} target="_blank" rel="noopener noreferrer">public MyMUN conference and award record</a> for the itemized profile.</p>
          <details>
            <summary>Read the full descriptions for all 12 mapped locations</summary>
            <ol>{locations.map((place) => <li key={place.id}>
              <h3>{place.city}, {place.country}</h3>
              <p><strong>Record:</strong> {place.role}</p>
              <p><strong>Contribution:</strong> {place.contribution}</p>
              <p><strong>Focus:</strong> {place.context}</p>
            </li>)}</ol>
          </details>
        </section>
        {selected && <PlaceModal place={selected} onClose={() => setSelectedPlace(null)}/>}
      </section>}

      {active === "societies" && <section className="content-view societies-view">
        <SocietiesExperience/>
      </section>}

      {active === "legal" && <section className="content-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> RESEARCH LIBRARY · FIELD NOTES</p><h1>Law, policy <em>& the public good.</em></h1></div><p className="section-intro">Research and commentary on the questions shaping public life. Choose a subject or search the notes, then open any paper to read it here.</p></div>
        <div className="paper-controls"><label className="paper-search-label"><span className="library-count">SEARCH THE ARCHIVE</span><input className="paper-search" type="search" value={paperSearch} onChange={(event) => setPaperSearch(event.target.value)} placeholder="Title, topic, or keyword…" aria-label="Search research papers"/></label><span className="library-count">{String(visiblePapers.length).padStart(2, "0")} OF {String(papers.length).padStart(2, "0")} NOTES</span><div className="filter-list" role="group" aria-label="Filter papers by category">{categories.map((item) => <button type="button" className={category === item ? "selected" : ""} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
        {visiblePapers.length ? <div className="paper-list">{visiblePapers.map((paper, index) => <article className="paper-row" key={`${paper.title}-${index}`}><span className="paper-index">{String(index + 1).padStart(2, "0")}</span><div className="paper-meta"><span>{paper.category} · {paper.date}</span><h2>{paper.title}</h2><p>{paper.summary}</p></div><div className="paper-cta"><Link className="paper-open" href={`/research/${paperSlug(paper)}`}>Read paper <Icon name="arrow"/></Link><button className="paper-preview" type="button" onClick={() => setSelectedPaper(paper)}>Quick preview</button></div></article>)}</div> : <div className="empty-library"><span className="empty-icon">⌑</span><h2>No matching notes.</h2><p>Try a different title, topic, or category.</p></div>}
        {selectedPaper && <div className="modal-backdrop paper-backdrop" role="presentation" onClick={() => setSelectedPaper(null)}><section className="paper-modal" role="dialog" aria-modal="true" aria-label={`Reading ${selectedPaper.title}`} onClick={(event) => event.stopPropagation()}><header className="paper-modal-header"><div><p className="eyebrow">{selectedPaper.category} · {selectedPaper.date}</p><h2>{selectedPaper.title}</h2></div><div className="paper-modal-actions"><a href={selectedPaper.pdf} target="_blank" rel="noreferrer">Open PDF ↗</a><button className="modal-close" onClick={() => setSelectedPaper(null)} aria-label="Close reader">×</button></div></header><iframe className="paper-viewer" src={`${selectedPaper.pdf}#toolbar=1&navpanes=0&view=FitH`} title={`PDF reader: ${selectedPaper.title}`}/></section></div>}
        <section className="research-credentials" aria-labelledby="research-credentials-title"><div className="research-credentials-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> AUTHOR DOSSIER</p><h2 id="research-credentials-title">Author credentials &amp; field work</h2></div><a href="https://www.pakistantoday.com.pk/author/cmu0368is016pmsi7x1z9t9b1" target="_blank" rel="noopener noreferrer">Pakistan Today author profile ↗</a></div><div className="credential-band"><div className="credential-lead"><span className="eyebrow">FIELD OF PRACTICE</span><b>Youth, peace &amp; human security.</b><p>UNICEF · UNITAR · UNSSC · Amnesty International</p></div><div className="credential-list">{credentials.map((item) => <div key={item.title}><b>{item.title}</b><span>{item.organization}</span></div>)}</div></div><div className="impact-note"><span>CLIMATE &amp; CIVIC ACTION</span><p>Greenpeace volunteer with the <b>“Protect the Oceans”</b> campaign; petition drives contributed to a global mobilization that secured 5.5 million additional supporters.</p><span>THINK TANK ENGAGEMENT · HUDSON INSTITUTE · ATLANTIC COUNCIL · FREEDOM HOUSE</span></div></section>
      </section>}

      {active === "hall" && <section className="content-view hall-view">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> HISTORY · NAVIGATION · INSPIRATION</p><h1>Hall of Fame <em>& the name Drake.</em></h1></div><p className="section-intro">Four figures whose lives crossed strategy, exploration, and command of the sea.</p></div>
        <HallOfFameScene/>
        <DrakeStory/>
      </section>}

      {active === "contact" && <section className="content-view contact-view"><div className="contact-left"><p className="eyebrow"><span className="eyebrow-line"/> COMMUNICATION BAY · OPEN CHANNEL</p><h1>Have a mission <em>in mind?</em></h1><p className="contact-lead">For admissions, thoughtful technical questions, or a project worth building together — my inbox is open.</p><button className="email-copy" onClick={copyEmail}><span className="email-icon">✉</span><span><small>WRITE DIRECTLY</small><b>{profile.email}</b></span><span className="copy-label">{copied ? "COPIED ✓" : "COPY ↗"}</span></button><div className="social-ledger"><span>THE SOCIAL LEDGER</span><div><a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X profile">X</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">in</a><a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">gh</a></div></div></div>
        <form className="contact-form" onSubmit={submitContact}><div className="form-title"><span>01 — SEND A MESSAGE</span><span>REPLY WHEN I CAN</span></div><label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="How should I address you?"/></label><label>Your email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"/></label><label>Your message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Tell me a little about it…"/></label><div className="hp-field" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div><button className="button-gold submit-button" disabled={sending}>{sending ? "Sending…" : "Send message"}<Icon name="arrow"/></button><p className="form-status" aria-live="polite">{formStatus || "Your message is sent securely when delivery is configured."}</p><p className="privacy-note">Your details are used only to reply to this message.</p></form>
      </section>}
    </div>

    <RadarTransition active={mapRadarActive} onComplete={completeMapRadar}/>
    <SiteFooter />
    <Reis />
  </main>;
}
