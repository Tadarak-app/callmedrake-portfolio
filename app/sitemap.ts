import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { paperSlug, papers } from "@/lib/content";
import { PERSON_IMAGE_URLS, SITE_URL } from "@/lib/seo";

const sectionPaths = ["/", "/about", "/services", "/experience", "/societies", "/research", "/hall-of-fame", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const builtAt = new Date();
  const sections: MetadataRoute.Sitemap = sectionPaths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: builtAt,
    ...(path === "/about" ? { images: PERSON_IMAGE_URLS } : {})
  }));

  const published: MetadataRoute.Sitemap = papers.flatMap((paper) => {
    const slug = paperSlug(paper);
    const pdfPath = paper.pdf.replace(/^\/+/, "");
    const absoluteFile = join(process.cwd(), "public", pdfPath);
    if (!slug || !existsSync(absoluteFile)) return [];
    const pdfLastModified = statSync(absoluteFile).mtime;
    return [
      { url: new URL(`/research/${slug}`, SITE_URL).toString(), lastModified: builtAt },
      { url: new URL(`/${pdfPath}`, SITE_URL).toString(), lastModified: pdfLastModified }
    ];
  });

  return [...sections, ...published];
}
