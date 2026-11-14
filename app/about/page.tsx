import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/structured-data";
import { profile } from "@/lib/content";
import { pageMetadata, PERSON_IMAGE_PATH } from "@/lib/seo";

const title = "Zohaib Qaiser (Drake Qaiser) — Public Profile & Biography";
const description = "Zohaib Qaiser, also known as Drake Qaiser and Call Me Drake, is a Lahore-based developer, policy researcher, MUN leader, and Pakistan Today columnist.";

export const metadata = pageMetadata(title, description, "/about", PERSON_IMAGE_PATH, "Zohaib Qaiser, also known as Drake Qaiser, at SA Gardens FC");

const identityProfiles = [
  { label: "LinkedIn", href: profile.links.linkedin, detail: "Professional profile" },
  { label: "X", href: profile.links.x, detail: "Public account" },
  { label: "GitHub", href: profile.links.github, detail: "Public profile and repositories" },
  { label: "MyMUN", href: profile.links.mymun, detail: "Conference record and awards" }
];

const publicRecords = [
  {
    eyebrow: "PUBLICATION · PAKISTAN TODAY",
    title: "Pakistan needs a protection screen before it deports",
    detail: "Opinion article published September 13, 2026. The Pakistan Today author archive identifies Zohaib Qaiser as a freelance columnist.",
    href: profile.links.pakistanTodayArticle,
    linkLabel: "Read the article"
  },
  {
    eyebrow: "MODEL UNITED NATIONS · MMUNS 2026",
    title: "Secretary-General & Patron",
    detail: "The conference listing names Zohaib Qaiser in this leadership role.",
    href: profile.links.mmunsEvent,
    linkLabel: "View the conference record"
  },
  {
    eyebrow: "MUN PROFILE · MYMUN",
    title: "Conference and award history",
    detail: "The MyMUN profile currently lists 37 conferences and 4 awards; some entries are marked self-reported or upcoming on the source profile.",
    href: profile.links.mymun,
    linkLabel: "View the MyMUN profile"
  }
];

const publicCode = [
  { title: "Call Me Drake portfolio", href: "https://github.com/Tadarak-app/callmedrake-portfolio" },
  { title: "Tadarak app", href: "https://github.com/Tadarak-app/tadarak-app" },
  { title: "Penzo-Mart", href: "https://github.com/Tadarak-app/Penzo-Mart" }
];

export default function AboutPage() {
  return <main className="paper-reader-page">
    <StructuredData path="/about" title={title} description={description} />
    <header className="reader-header">
      <Link href="/" className="reader-back">← CALL ME DRAKE</Link>
      <Link className="reader-brand" href="/"><img src="/icon.svg" alt=""/> CALL ME <b>DRAKE</b></Link>
    </header>
    <article className="reader-article public-profile-article">
      <p className="eyebrow">OFFICIAL PROFILE · LAHORE, PAKISTAN</p>
      <h1>Zohaib Qaiser <em>(Drake Qaiser)</em></h1>
      <p className="reader-author">Also known online as Drake and Call Me Drake</p>
      <p className="reader-summary">Zohaib Qaiser is a Lahore-based software developer, international policy researcher, and Model United Nations participant. His public work spans digital products, youth policy, diplomacy, civic campaigns, football, and writing. This page brings his public profiles and third-party records together so readers can verify the work and find the correct Zohaib Qaiser.</p>
      <div className="profile-portrait-grid" aria-label="Zohaib Qaiser's SA Gardens FC player recognitions">
        <figure className="profile-portrait"><img src={PERSON_IMAGE_PATH} alt="Zohaib Qaiser at SA Gardens FC after receiving Player of the Month recognition." width={481} height={648} fetchPriority="high"/><figcaption>Zohaib Qaiser (Drake Qaiser), shown in the SA Gardens FC Player of the Month recognition post.</figcaption></figure>
        <figure className="profile-portrait"><img src="/images/zohaib-qaiser-sa-gardens-best-player.webp" alt="Zohaib Qaiser holding his SA Gardens FC Best Player award." width={481} height={748}/><figcaption>Zohaib Qaiser with the SA Gardens FC Best Player recognition.</figcaption></figure>
      </div>

      <section className="profile-evidence-section" aria-labelledby="public-records-heading">
        <p className="eyebrow">INDEPENDENT PUBLIC RECORDS</p>
        <h2 id="public-records-heading">Published work &amp; public roles</h2>
        <div className="profile-evidence-grid">
          {publicRecords.map((record) => <article className="profile-evidence-card" key={record.title}>
            <p className="profile-evidence-eyebrow">{record.eyebrow}</p>
            <h3>{record.title}</h3>
            <p>{record.detail}</p>
            <a href={record.href} target="_blank" rel="noopener noreferrer">{record.linkLabel} ↗</a>
          </article>)}
        </div>
      </section>

      <section className="profile-evidence-section" aria-labelledby="profiles-heading">
        <p className="eyebrow">IDENTITY LINKS</p>
        <h2 id="profiles-heading">Public profiles</h2>
        <div className="profile-evidence-grid profile-link-grid">
          {identityProfiles.map((item) => <a className="profile-evidence-card profile-link-card" key={item.label} href={item.href} target="_blank" rel="me noreferrer">
            <span className="profile-evidence-eyebrow">{item.detail}</span>
            <strong>{item.label}</strong>
            <span className="profile-card-arrow" aria-hidden="true">↗</span>
          </a>)}
          <a className="profile-evidence-card profile-link-card" href={profile.links.pakistanTodayAuthor} target="_blank" rel="me noreferrer">
            <span className="profile-evidence-eyebrow">AUTHOR ARCHIVE</span>
            <strong>Pakistan Today</strong>
            <span className="profile-card-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="profile-evidence-section" aria-labelledby="code-heading">
        <p className="eyebrow">SOFTWARE · OPEN REPOSITORIES</p>
        <h2 id="code-heading">Public code</h2>
        <p className="reader-summary">These public repositories are published under the GitHub profile named Zohaib Qaiser.</p>
        <ul className="profile-code-list">
          {publicCode.map((repo) => <li key={repo.href}><a href={repo.href} target="_blank" rel="noopener noreferrer">{repo.title} ↗</a></li>)}
        </ul>
      </section>

      <section className="profile-evidence-section">
        <p className="eyebrow">MORE FROM THIS PORTFOLIO</p>
        <p className="profile-internal-links"><Link href="/experience">MUN experience</Link><Link href="/research">Policy research library</Link><Link href="/societies">Football, technology &amp; societies</Link></p>
      </section>
    </article>
    <SiteFooter />
  </main>;
}
