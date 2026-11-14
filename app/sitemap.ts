import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { paperSlug, papers } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

const sectionPaths = ["/", "/about", "/services", "/experience", "/societies", "/research", "/hall-of-fame", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const builtAt = new Date();
  const sections: MetadataRoute.Sitemap = sectionPaths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: builtAt
  }));

  const published: MetadataRoute.Sitemap = papers.flatMap((paper) => {
    const slug = paperSlug(paper);
    const pdfPath = paper.pdf.replace(/^\/+/, "");
    const absoluteFile = join(process.cwd(), "public", pdfPath);
    if (!slug || !existsSync(absoluteFile)) return [];
    const lastModified = statSync(absoluteFile).mtime;
    return [
      { url: new URL(`/research/${slug}`, SITE_URL).toString(), lastModified },
      { url: new URL(`/${pdfPath}`, SITE_URL).toString(), lastModified }
    ];
  });

  return [...sections, ...published];
}
