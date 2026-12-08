import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/structured-data";
import { paperSlug, papers } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

function findPaper(slug: string) {
  return papers.find((paper) => paperSlug(paper) === slug);
}

function authorLabel(paper: (typeof papers)[number]) {
  return paper.author === "Zohaib Qaiser" ? "Zohaib Qaiser (Drake Qaiser)" : paper.author;
}

function pageTitle(paper: (typeof papers)[number]) {
  const author = authorLabel(paper);
  const attribution = author ? ` | ${author}` : paper.source ? ` | ${paper.source}` : "";
  return `${paper.title}${attribution} | Call Me Drake`;
}

function pageDescription(paper: (typeof papers)[number]) {
  const author = authorLabel(paper);
  const attribution = author ? `By ${author}. ` : paper.source ? `Simulation document prepared under ${paper.source}. ` : "";
  return `${attribution}${paper.summary}`;
}

export function generateStaticParams() {
  return papers.map((paper) => ({ slug: paperSlug(paper) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = findPaper(slug);
  if (!paper) return { title: "Research paper not found | Call Me Drake", robots: { index: false, follow: true } };
  const title = pageTitle(paper);
  const description = pageDescription(paper);
  return pageMetadata(title, description, `/research/${slug}`, undefined, undefined, "article");
}

export default async function PaperReaderPage({ params }: PageProps) {
  const { slug } = await params;
  const paper = findPaper(slug);
  if (!paper) notFound();
  const title = pageTitle(paper);
  const description = pageDescription(paper);
  const pagePath = `/research/${slug}`;
  const transcript = readFileSync(join(process.cwd(), "public", "papers", "text", `${slug}.txt`), "utf8");
  const transcriptBlocks = transcript.trim().split(/\n\s*\n/).filter(Boolean);

  return <main className="paper-reader-page">
    <StructuredData path={pagePath} title={title} description={description} article={{ title: paper.title, summary: paper.summary, datePublished: paper.date, url: pagePath, pdfUrl: paper.pdf, author: paper.author, category: paper.category }} />
    <header className="reader-header">
      <Link href="/research" className="reader-back">← RESEARCH LIBRARY</Link>
      <Link className="reader-brand" href="/"><img src="/icon.svg" alt=""/> CALL ME <b>DRAKE</b></Link>
    </header>
    <article className="reader-article">
      <p className="eyebrow">{paper.category} · {paper.date}</p>
      <h1>{paper.title}</h1>
      <p className="reader-author">{authorLabel(paper) ? `By ${authorLabel(paper)}` : paper.source ? `Prepared under ${paper.source} · individual contributors are not named in the PDF` : "Individual author attribution is not specified in the source PDF"}</p>
      <p className="reader-summary">{paper.summary}</p>
      <div className="reader-actions"><a className="button-gold" href={paper.pdf} download>Download PDF <span aria-hidden="true">↓</span></a><a className="reader-open" href={paper.pdf} target="_blank" rel="noreferrer">Open PDF in a new tab ↗</a><a className="reader-open" href={`/papers/text/${slug}.txt`} download>Download plain text ↗</a></div>
      <section className="paper-full-text" aria-labelledby="paper-full-text-heading">
        <h2 id="paper-full-text-heading">Full text</h2>
        <p className="paper-transcript-note">This readable text version preserves the content of the published source PDF. The original PDF is available below and as a download.</p>
        <div className="paper-transcript">
          {transcriptBlocks.map((block, index) => /^(PREAMBLE|PART\s+[IVX]+(?:\s.*)?|Article\s+\d+(?:\.\d+)?(?:\s.*)?|ANNEX(?:URE)?\s+[A-Z0-9]+.*|References)$/i.test(block)
            ? <h3 key={`${index}-${block}`}>{block}</h3>
            : <p key={`${index}-${block}`}>{block}</p>)}
        </div>
      </section>
      <details className="paper-pdf-details">
        <summary>Open the original PDF in this page</summary>
        <iframe className="reader-pdf" src={`${paper.pdf}#toolbar=1&navpanes=0&view=FitH`} title={`Full PDF reader: ${paper.title}`} loading="lazy"/>
      </details>
    </article>
    <SiteFooter />
  </main>;
}
