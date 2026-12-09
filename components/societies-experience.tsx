"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { footballMilestones, profile, reconHighlights, reconLoadout, societies } from "@/lib/content";
import { RadarTransition } from "@/components/radar-transition";

type Project = {
  id: string;
  name: string;
  slug: string;
  domain: string;
  href: string;
  description: string;
  previewImage: string;
  previewAlt?: string;
};

type FootballImage = {
  id: string;
  name: string;
  label: string;
  image: string;
  alt: string;
};

const projects: Project[] = [
  { id: "tadarak", name: "Tadarak", slug: "tadarak", domain: "tadarak-app.vercel.app", href: "https://tadarak-app.vercel.app", description: "Modern Qadha prayer tracker", previewImage: "/societies/project-tadarak.webp" },
  { id: "faiconomics", name: "Faiconomics.edu", slug: "faiconomics", domain: "faiconomics.vercel.app", href: "https://faiconomics.vercel.app", description: "Cambridge and Edexcel economics mentorship", previewImage: "/societies/project-faiconomics.webp" },
  { id: "penzo-lovat", name: "Penzo Mart", slug: "penzo-lovat", domain: "penzo-lovat.vercel.app", href: "https://penzo-lovat.vercel.app", description: "Neighbourhood grocery storefront and delivery", previewImage: "/societies/project-penzo-mart.webp" },
  { id: "vista-royal", name: "Vista Royal", slug: "vista-royal", domain: "vista-royal.vercel.app", href: profile.links.vistaRoyal, description: "Pakistani boutique fashion and luxury ladies wear", previewImage: "/societies/project-vista-royal.webp", previewAlt: "Editorial fabric detail from Vista Royal's luxury ladies-wear website" }
];

const footballImages: FootballImage[] = [
  { id: "potm", name: "Player of the Month", label: "MONTHLY HONOUR", image: "/societies/football-potm.webp", alt: "SA Gardens FC Player of the Month graphic for Zohaib" },
  { id: "best-player", name: "Best Player", label: "PLAYER RECOGNITION", image: "/societies/football-best-player.webp", alt: "SA Gardens FC Best Player recognition graphic for Zohaib" }
];

const teamImages: FootballImage[] = [
  { id: "club-team", name: "SA Gardens FC · squad", label: "CLUB · TEAM PHOTO", image: "/societies/football-team.webp", alt: "Zohaib with teammates at a SA Gardens FC team event" },
  { id: "winning-team", name: "SA Gardens FC · winning team", label: "CLUB · WINNING TEAM", image: "/societies/football-winning-team.webp", alt: "SA Gardens FC winning team graphic featuring Zohaib and teammates" }
];

const codeSnippet = [
  "while not agi.converged():",
  "    world_model = agi.perceive(environment)",
  "    agi.weights = agi.rewrite_architecture(world_model)",
  "    agi.bootstrap()"
].join("\n");

function LiveCodeCard() {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let index = 0;
    let deleting = false;
    let pauseUntil = 0;
    const timer = window.setInterval(() => {
      if (!deleting) {
        if (index < codeSnippet.length) {
          index += 1;
          setTyped(codeSnippet.slice(0, index));
        } else if (!pauseUntil) {
          pauseUntil = Date.now() + 1450;
        } else if (Date.now() >= pauseUntil) {
          deleting = true;
        }
      } else if (index > 0) {
        index = Math.max(0, index - 3);
        setTyped(codeSnippet.slice(0, index));
      } else {
        deleting = false;
        pauseUntil = 0;
      }
    }, 38);
    return () => window.clearInterval(timer);
  }, []);

  return <div className="live-code-card">
    <div className="card-topline"><span>01 / Build</span><span>01 / 03</span></div>
    <h2>Programming</h2>
    <div className="live-code-terminal" aria-label="Python code typing animation">
      <pre aria-hidden="true"><code>{typed}<span className="live-code-cursor"/></code></pre>
    </div>
  </div>;
}

const lifeAtLacasCards = [
  { title: "LACAS Burki A-Levels Futsal Squad", image: "/societies/lacas-burki-futsal-squad.jpg", alt: "LACAS Burki A-Levels futsal squad poster" },
  { title: "Batch of 2027", image: "/societies/batch-of-2027.jpg", alt: "Formal group photo of the Batch of 2027" },
  { title: "Sports Medals at AL JT LACAS", image: "/societies/lacas-burki-medals.jpg", alt: "Zohaib holding sports medals at AL JT LACAS" },
  { title: "Student Council Gown", image: "/societies/lacas-burki-gown.jpg", alt: "Mirror photo wearing a black academic gown with red trim" }
];

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
}

function ProjectTerminal() {
  const [selectedId, setSelectedId] = useState("vista-royal");
  const project = projects.find((item) => item.id === selectedId) ?? projects[0];
  const log = useMemo(() => [
    `drake@field-kit:~/projects/${project.slug} $ connect --target ${project.domain}`,
    "[route] matching supplied live-project address",
    `[host] ${project.domain}`,
    `[surface] ${project.description}`,
    "[source] repository manifest is not mirrored in this portfolio",
    "[action] external project link armed"
  ].join("\n"), [project]);
  const [typedLog, setTypedLog] = useState("");

  useEffect(() => {
    setTypedLog("");
    let cursor = 0;
    const timer = window.setInterval(() => {
      cursor += 1;
      setTypedLog(log.slice(0, cursor));
      if (cursor >= log.length) window.clearInterval(timer);
    }, 13);
    return () => window.clearInterval(timer);
  }, [log]);

  return <section className="society-module build-module" aria-labelledby="build-title">
    <div className="module-heading">
      <div><p className="hud-kicker"><span/> 01 / BUILD · PROJECT DIRECTORY</p><h2 id="build-title">Programming <em>society.</em></h2></div>
      <p>Four live builds. Select a directory to inspect its route, then open the deployed project.</p>
    </div>
    <div className="ide-frame">
      <aside className="ide-sidebar" aria-label="Programming project directory">
        <div className="ide-sidebar-top"><span>EXPLORER</span><span>04 TARGETS</span></div>
        <p className="ide-folder">⌄ &nbsp; /root/projects</p>
        <div className="project-tree">
          {projects.map((item, index) => <button key={item.id} type="button" className={`project-tree-item ${item.id === project.id ? "is-selected" : ""}`} aria-pressed={item.id === project.id} onClick={() => setSelectedId(item.id)}>
            <span className="tree-index">0{index + 1}</span><span className="tree-name">{item.slug}<small>{item.domain}</small></span><span className="tree-caret">›</span>
          </button>)}
        </div>
        <div className="ide-sidebar-foot"><i/> CONNECTION READY <span>HTTPS</span></div>
      </aside>
      <div className="ide-main">
        <div className="ide-tabs"><span><i/> {project.slug} / deploy.log</span><span>READ ONLY</span></div>
        <div className="terminal-window" aria-label={`Connection log for ${project.name}`}>
          <div className="terminal-bar"><span>FIELD TERMINAL <b>·</b> SESSION 01</span><span className="terminal-live"><i/> LIVE LINK</span></div>
          <pre aria-hidden="true"><code>{typedLog}<span className="terminal-caret"/></code></pre>
          <p className="terminal-note" role="status">Selected target: <b>{project.name}</b>. The portfolio links to the live deployment; project source details are not assumed.</p>
        </div>
        <div className="project-preview">
          <div className="preview-screenshot"><img src={project.previewImage} alt={project.previewAlt ?? `Live homepage preview of ${project.name}`} loading="lazy"/></div>
          <div className="preview-copy"><span>DEPLOYED PROJECT · {project.id.toUpperCase()}</span><h3>{project.name}</h3><p>{project.description}</p><p className="preview-domain">{project.domain}</p></div>
          <a className="preview-open" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} in a new tab`}>OPEN LIVE <Arrow/></a>
        </div>
      </div>
    </div>
  </section>;
}

function FootballBoard() {
  const [activeAward, setActiveAward] = useState(footballImages[0].id);
  const [expandedTeam, setExpandedTeam] = useState(teamImages[0].id);
  const activeAwardImage = footballImages.find((image) => image.id === activeAward) ?? footballImages[0];

  return <section className="society-module football-module" aria-labelledby="football-title">
    <div className="module-heading">
      <div><p className="hud-kicker"><span/> 02 / PLAY · SCOUTING BOARD</p><h2 id="football-title">Football <em>in formation.</em></h2></div>
      <p>Club milestones, team moments, and player recognition from SA Gardens FC.</p>
    </div>
    <div className="football-board">
      <div className="pitch-panel">
        <div className="pitch-topline"><span>SA GARDENS FC · MATCH ANALYSIS</span><span>BURKI / PK</span></div>
        <div className="pitch" role="group" aria-label="Football recognition markers">
          <div className="pitch-half-line"/><div className="pitch-center-circle"/><div className="pitch-box pitch-box-top"/><div className="pitch-box pitch-box-bottom"/>
          <svg className="passing-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M18 70 C35 58 40 48 52 42 S72 30 82 27"/><path d="M52 42 C61 49 66 59 73 72"/></svg>
          <button className={`pitch-node node-potm ${activeAward === "potm" ? "is-active" : ""}`} type="button" onClick={() => setActiveAward("potm")} aria-pressed={activeAward === "potm"}><span>01</span><b>POTM</b></button>
          <button className={`pitch-node node-best ${activeAward === "best-player" ? "is-active" : ""}`} type="button" onClick={() => setActiveAward("best-player")} aria-pressed={activeAward === "best-player"}><span>02</span><b>BEST PLAYER</b></button>
          <button className="pitch-node node-team" type="button" onClick={() => setExpandedTeam(teamImages[1].id)}><span>03</span><b>TEAM</b></button>
          <div className="pitch-trophy" aria-hidden="true">✦</div>
        </div>
        <div className="pitch-legend"><span><i/> RECOGNITION MARKER</span><span>SELECT A NODE TO REVIEW</span></div>
      </div>
      <article className="award-display" aria-live="polite">
        <div className="award-display-head"><span>{activeAwardImage.label}</span><span>SA GARDENS FC</span></div>
        <button type="button" className="award-image-button" onClick={() => setActiveAward(activeAward === "potm" ? "best-player" : "potm")} aria-label={`Switch recognition image from ${activeAwardImage.name}`}>
          <img src={activeAwardImage.image} alt={activeAwardImage.alt} loading="lazy"/>
          <span className="award-image-scan" aria-hidden="true"/>
        </button>
        <div className="award-display-foot"><div><span>RECOGNITION FILE</span><h3>{activeAwardImage.name}</h3></div><span>0{footballImages.findIndex((image) => image.id === activeAwardImage.id) + 1} / 02</span></div>
      </article>
    </div>
    <div className="team-accordion" aria-label="Football team photo gallery">
      <div className="team-accordion-heading"><span>THE SQUAD · CLUB PHOTO FILES</span><span>FOCUS OR SELECT TO EXPAND</span></div>
      <div className="team-photo-list">
        {teamImages.map((image, index) => <button type="button" key={image.id} className={`team-photo-card ${expandedTeam === image.id ? "is-expanded" : ""}`} aria-pressed={expandedTeam === image.id} onMouseEnter={() => setExpandedTeam(image.id)} onFocus={() => setExpandedTeam(image.id)} onClick={() => setExpandedTeam(image.id)}>
          <img src={image.image} alt={image.alt} loading="lazy"/>
          <span className="team-photo-shade"/>
          <span className="team-photo-meta"><small>0{index + 1} · {image.label}</small><b>{image.name}</b></span>
          <span className="team-photo-expand" aria-hidden="true">↗</span>
        </button>)}
      </div>
    </div>
  </section>;
}

function LifeAtLacas() {
  return <section className="society-module lacas-module" aria-labelledby="lacas-title">
    <div className="module-heading">
      <div><p className="hud-kicker"><span/> 03 / COMMUNITY · LACAS BURKI</p><h2 id="lacas-title">Life at <em>LACAS Burki.</em></h2></div>
      <p>School, sport, and the people who make the day memorable.</p>
    </div>
    <div className="lacas-gallery">
      {lifeAtLacasCards.map((card, index) => <figure className="lacas-card" key={card.title}>
        <div className="lacas-image"><img src={card.image} alt={card.alt} loading="lazy"/></div>
        <figcaption><span>0{index + 1} · LACAS BURKI</span><b>{card.title}</b></figcaption>
      </figure>)}
    </div>
  </section>;
}

function BestGoalTrajectory() {
  return <section className="society-module goal-module" aria-labelledby="goal-title">
    <div className="module-heading">
      <div><p className="hud-kicker"><span/> 04 / PLAY · GOAL RECONSTRUCTION</p><h2 id="goal-title">Drake’s <em>Insane Goal.</em></h2></div>
      <p>My own futsal-goal reconstruction: a lob over the defender, a mid-air volley, and the finish into the goal.</p>
    </div>
    <div className="goal-visuals">
      <figure className="goal-pitch-figure">
        <figcaption>DRAKE’S INSANE GOAL · FIELD RECONSTRUCTION</figcaption>
        <svg className="goal-pitch" viewBox="0 0 760 300" role="img" aria-label="Drake’s futsal goal reconstruction: a lob clears the defender, drops to a mid-air volley, then travels into the goal">
          <defs>
            <linearGradient id="goalField" x1="0" x2="1"><stop stopColor="#12392f"/><stop offset="1" stopColor="#0a241f"/></linearGradient>
            <linearGradient id="goalPath" x1="0" x2="1"><stop stopColor="#f0d788"/><stop offset="1" stopColor="#df825f"/></linearGradient>
          </defs>
          <rect x="22" y="28" width="716" height="238" rx="2" fill="url(#goalField)" stroke="#d4af37" strokeOpacity=".55"/>
          <path d="M22 148H738M380 28V266" stroke="#d4af37" strokeOpacity=".2" fill="none"/>
          <circle cx="380" cy="148" r="51" fill="none" stroke="#d4af37" strokeOpacity=".2"/>
          <path d="M22 86h82v124H22M738 86h-82v124h82" fill="none" stroke="#d4af37" strokeOpacity=".34"/>
          <path d="M80 222 C145 208 190 92 285 76 C365 62 431 207 510 204 C586 201 635 117 701 86" fill="none" stroke="url(#goalPath)" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 8"/>
          <circle cx="285" cy="76" r="7" fill="#f1dfaa" stroke="#0b131a" strokeWidth="3"/>
          <circle cx="510" cy="204" r="8" fill="#e78f6c" stroke="#0b131a" strokeWidth="3"/>
          <circle cx="701" cy="86" r="7" fill="#f1dfaa" stroke="#0b131a" strokeWidth="3"/>
          <path d="M267 76v153m-8-153h16m-16 153h16" stroke="#f1dfaa" strokeOpacity=".8" strokeWidth="1.5"/>
          <path d="M656 79v136m-8-136h15m-15 136h15" stroke="#d4af37" strokeOpacity=".7" strokeWidth="2"/>
          <path d="M656 80h51v135h-51m8-128v121m8-121v121m8-121v121m8-121v121m8-121v121" stroke="#d4af37" strokeOpacity=".24" fill="none"/>
          <text x="220" y="48">1.5 m · CLEARS 1.8 m DEFENDER</text>
          <text x="444" y="242">3.0 m · MID-AIR VOLLEY</text>
          <text x="660" y="65">GOAL</text>
          <text x="36" y="250">LOB</text>
        </svg>
        <div className="goal-legend"><span><i className="goal-legend-lob"/> Initial lob</span><span><i className="goal-legend-volley"/> Volley strike · 3.0 m</span><span><i className="goal-legend-goal"/> Goal</span></div>
      </figure>
    </div>
  </section>;
}

function OpportunityHorizon() {
  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = rail.querySelectorAll<HTMLElement>(".opportunity-card");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return <section className="society-module opportunity-module" aria-labelledby="opportunity-title">
    <div className="module-heading">
      <div><p className="hud-kicker"><span/> 03 / PROGRESS · OPPORTUNITY HORIZON</p><h2 id="opportunity-title">A record of <em>opportunity.</em></h2></div>
      <p>Four markers on the sporting course so far. Scroll naturally; each milestone comes into focus as it enters view.</p>
    </div>
    <div className="opportunity-rail" ref={railRef}>
      {footballMilestones.map((milestone, index) => <article className="opportunity-card" key={milestone}>
        <div className="opportunity-orbit"><span>0{index + 1}</span><i/></div>
        <div className="opportunity-copy"><span>FIELD NOTE · {String(index + 1).padStart(2, "0")}</span><p>{milestone}</p></div>
        <span className="opportunity-forward" aria-hidden="true">↗</span>
      </article>)}
    </div>
  </section>;
}

function LoadoutBench({ onOpenTactical }: { onOpenTactical: () => void }) {
  const [activePart, setActivePart] = useState(0);
  const part = reconLoadout[activePart];

  return <section className="society-module loadout-module" aria-labelledby="loadout-title">
    <div className="module-heading">
      <div><p className="hud-kicker"><span/> 04 / COMPETE · VS RECON LOADOUT</p><h2 id="loadout-title">The customization <em>bench.</em></h2></div>
      <p>Precision equipment notes for the existing 7.62 NATO build, with the supplied VS Recon sniper image integrated below.</p>
    </div>
    <div className="loadout-workbench">
      <div className="weapon-stage">
        <div className="weapon-stage-grid" aria-hidden="true"/>
        <div className="weapon-ring weapon-ring-one" aria-hidden="true"/><div className="weapon-ring weapon-ring-two" aria-hidden="true"/>
        <img className="weapon-render" src="/societies/vs-recon-rifle.jpg" alt="VS Recon one-shot sniper weapon build"/>
        <div className="weapon-stage-corner weapon-corner-top">VS RECON / 7.62 NATO</div><div className="weapon-stage-corner weapon-corner-bottom">BLUEPRINT BAY · 01</div>
        <div className="weapon-stage-scan" aria-hidden="true"/>
      </div>
      <div className="attachment-console">
        <div className="attachment-console-head"><span>ATTACHMENT CONFIGURATION</span><span>05 PARTS</span></div>
        <div className="attachment-list" role="tablist" aria-label="VS Recon loadout parts">
          {reconLoadout.map((attachment, index) => <button className={`attachment-option ${activePart === index ? "is-active" : ""}`} key={attachment.slot} type="button" role="tab" aria-selected={activePart === index} onClick={() => setActivePart(index)}>
            <span className="attachment-index">0{index + 1}</span><span className="attachment-copy"><small>{attachment.slot}</small><b>{attachment.name}</b></span><span className="attachment-arrow">›</span>
          </button>)}
        </div>
        <div className="attachment-detail" role="tabpanel"><span>SELECTED COMPONENT · {part.slot.toUpperCase()}</span><h3>{part.name}</h3><p>{part.effect}</p></div>
        <div className="loadout-highlights"><span>BUILD HIGHLIGHTS</span>{reconHighlights.map((highlight) => <b key={highlight}>{highlight}</b>)}</div>
      </div>
    </div>
    <div className="tactical-access-row"><div><span>SEALED RECORD · ESPORTS</span><p>Open the PlayStation profile capture showing the highest-kills record.</p></div><button type="button" className="tactical-access-button" onClick={onOpenTactical}>[ ACCESS_TACTICAL_DATA ] <Arrow/></button></div>
  </section>;
}

function TacticalDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  if (!open) return null;

  return <div className="tactical-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="tactical-dialog" role="dialog" aria-modal="true" aria-labelledby="tactical-dialog-title">
      <button type="button" className="tactical-close" aria-label="Close tactical file" onClick={onClose}>×</button>
      <p className="tactical-alert"><i/> CRITICAL PERFORMANCE DETECTED</p>
      <h2 id="tactical-dialog-title">Highest-kills <em>record.</em></h2>
      <img className="tactical-screenshot" src="/societies/highest-kills-scoreboard.jpg" alt="PlayStation profile and Team Deathmatch scoreboard showing the highest-kills record"/>
      <button type="button" className="tactical-dismiss" onClick={onClose}>CLOSE FILE <span>ESC</span></button>
    </section>
  </div>;
}

export function SocietiesExperience() {
  const [tacticalOpen, setTacticalOpen] = useState(false);
  const [radarActive, setRadarActive] = useState(false);
  const onCloseTactical = useCallback(() => setTacticalOpen(false), []);
  const onRadarComplete = useCallback(() => {
    setRadarActive(false);
    setTacticalOpen(true);
  }, []);
  const onOpenTactical = useCallback(() => setRadarActive(true), []);

  return <div className="societies-command" onPointerMove={(event) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }} onPointerLeave={(event) => {
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "15%");
  }}>
    <div className="societies-ambient-grid" aria-hidden="true"/><div className="societies-scanlines" aria-hidden="true"/>
    <div className="section-heading societies-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> PEOPLE · PRACTICE · PLAY</p><h1>The societies <em>that shape us.</em></h1></div><p className="section-intro">Different arenas. The same instinct to build, compete, and show up for the team.</p></div>
    <div className="societies-status-strip"><span><i/> FIELD SYSTEM ONLINE</span><span>LAHORE · PAKISTAN</span><span>03 ARENAS / 01 COURSE</span></div>
    <div className="society-grid society-overview">{societies.map((item, index) => <article className={`society-card society-${item.id}`} key={item.id}>
      {item.id !== "programming" && <img className="society-card-art" src={item.id === "sports" ? "/societies/futsal-football-card.jpg" : "/societies/task-force-141-soap.png"} alt="" aria-hidden="true"/>}
      {item.id === "programming" ? <LiveCodeCard/> : <>
        <div className="card-topline"><span>{item.eyebrow}</span><span>0{index + 1} / 03</span></div>
        <div className="society-emblem">{item.id === "esports" ? <span>✳</span> : <span>◈</span>}</div>
        <p className="eyebrow">{item.accent}</p><h2>{item.title}</h2><p className="card-copy">{item.text}</p>
        <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </>}
    </article>)}</div>
    <ProjectTerminal/>
    <FootballBoard/>
    <LifeAtLacas/>
    <BestGoalTrajectory/>
    <OpportunityHorizon/>
    <LoadoutBench onOpenTactical={onOpenTactical}/>
    <details className="society-text-index" id="society-text-index">
      <summary>Read the interactive records and direct links as text</summary>
      <section aria-labelledby="society-profile-index-title">
        <h2 id="society-profile-index-title">Society profiles and programming-card text</h2>
        <ul>{societies.map((item) => <li key={item.id}><strong>{item.title} — {item.accent}.</strong> {item.text} Focus: {item.tags.join(", ")}.</li>)}</ul>
        <p>The programming card's animated text:</p>
        <pre><code>{codeSnippet}</code></pre>
      </section>
      <section aria-labelledby="society-milestones-index-title">
        <h2 id="society-milestones-index-title">Football milestones</h2>
        <ul>{footballMilestones.map((milestone) => <li key={milestone}>{milestone}</li>)}</ul>
      </section>
      <section aria-labelledby="society-lacas-index-title">
        <h2 id="society-lacas-index-title">School and community photographs</h2>
        <ul>{lifeAtLacasCards.map((card) => <li key={card.title}><a href={card.image}>{card.title} — {card.alt}</a></li>)}</ul>
      </section>
      <section aria-labelledby="society-goal-index-title">
        <h2 id="society-goal-index-title">Futsal goal reconstruction</h2>
        <p>The sequence is an initial lob over the defender, a mid-air volley, then a finish into the goal. The illustration marks the lob at 1.5 m and the volley at 3.0 m.</p>
      </section>
      <section aria-labelledby="society-project-directory-title">
        <h2 id="society-project-directory-title">Public project directory</h2>
        <ul>{projects.map((project) => <li key={project.id}><a href={project.href} target="_blank" rel="noopener noreferrer">{project.name} — {project.description} ({project.domain})</a></li>)}</ul>
      </section>
      <section aria-labelledby="society-recognition-record-title">
        <h2 id="society-recognition-record-title">Football recognition and team photographs</h2>
        <ul>{footballImages.map((image) => <li key={image.id}><a href={image.image}>{image.name} — {image.alt}</a></li>)}{teamImages.map((image) => <li key={image.id}><a href={image.image}>{image.name} — {image.alt}</a></li>)}</ul>
      </section>
      <section aria-labelledby="society-loadout-record-title">
        <h2 id="society-loadout-record-title">Complete VS Recon attachment specifications</h2>
        <ul>{reconLoadout.map((attachment) => <li key={attachment.slot}><strong>{attachment.slot}: {attachment.name}.</strong> {attachment.effect}</li>)}</ul>
        <p>Build highlights: {reconHighlights.join("; ")}.</p>
      </section>
      <section aria-labelledby="society-esports-record-title">
        <h2 id="society-esports-record-title">Esports record image</h2>
        <p><a href="/societies/highest-kills-scoreboard.jpg">Open the public PlayStation profile and Team Deathmatch scoreboard image showing the highest-kills record.</a></p>
      </section>
    </details>
    <RadarTransition active={radarActive} onComplete={onRadarComplete}/>
    <TacticalDialog open={tacticalOpen} onClose={onCloseTactical}/>
  </div>;
}
