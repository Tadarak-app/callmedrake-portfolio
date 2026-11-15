import type { Metadata } from "next";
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

export function generateStaticParams() {
  return papers.map((paper) => ({ slug: paperSlug(paper) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = findPaper(slug);
  if (!paper) return { title: "Research paper not found | Call Me Drake", robots: { index: false, follow: true } };
  const title = `Zohaib Qaiser ("Drake") — ${paper.title} | Call Me Drake`;
  const description = `${paper.summary} Published ${paper.date}; category ${paper.category}.`;
  return pageMetadata(title, description, `/research/${slug}`);
}

export default async function PaperReaderPage({ params }: PageProps) {
  const { slug } = await params;
  const paper = findPaper(slug);
  if (!paper) notFound();
  const title = `Zohaib Qaiser ("Drake") — ${paper.title} | Call Me Drake`;
  const description = `${paper.summary} Published ${paper.date}; category ${paper.category}.`;
  const pagePath = `/research/${slug}`;

  return <main className="paper-reader-page">
    <StructuredData path={pagePath} title={title} description={description} article={{ title: paper.title, summary: paper.summary, datePublished: paper.date, url: paper.pdf, author: paper.author }} />
    <header className="reader-header">
      <Link href="/research" className="reader-back">← RESEARCH LIBRARY</Link>
      <Link className="reader-brand" href="/"><img src="/icon.svg" alt=""/> CALL ME <b>DRAKE</b></Link>
    </header>
    <article className="reader-article">
      <p className="eyebrow">{paper.category} · {paper.date}</p>
      <h1>{paper.title}</h1>
      <p className="reader-author">{paper.author ? `By ${paper.author}` : paper.source ? `Prepared under ${paper.source} · individual contributors are not named in the PDF` : "Individual author attribution is not specified in the source PDF"}</p>
      <p className="reader-summary">{paper.summary}</p>
      <div className="reader-actions"><a className="button-gold" href={paper.pdf} download>Download PDF <span aria-hidden="true">↓</span></a><a className="reader-open" href={paper.pdf} target="_blank" rel="noreferrer">Open PDF in a new tab ↗</a></div>
      <iframe className="reader-pdf" src={`${paper.pdf}#toolbar=1&navpanes=0&view=FitH`} title={`Full PDF reader: ${paper.title}`} loading="eager"/>
    </article>
    <SiteFooter />
  </main>;
}
