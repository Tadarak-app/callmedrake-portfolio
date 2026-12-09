import { HOME_DESCRIPTION, PERSON_IMAGE_URL, SITE_NAME, SITE_URL, SOCIAL_SAME_AS } from "@/lib/seo";

type Props = {
  path: string;
  title: string;
  description: string;
  article?: { title: string; summary: string; datePublished: string; url: string; pdfUrl: string; author?: string; category?: string };
};

export function StructuredData({ path, title, description, article }: Props) {
  const pageUrl = new URL(path, SITE_URL).toString();
  const personId = `${SITE_URL}/#zohaib-qaiser`;
  const isProfilePage = path === "/" || path === "/about";
  const pageNodeId = isProfilePage ? `${pageUrl}#profile-page` : pageUrl;
  const breadcrumbItems = path === "/" ? [] : [
    { name: "Call Me Drake", path: "/" },
    ...(article
      ? [{ name: "Research", path: "/research" }, { name: article.title, path }]
      : [{ name: title, path }])
  ];
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: HOME_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": personId }
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Zohaib Qaiser",
      alternateName: ["Drake Qaiser", "Drake", "Call Me Drake", "Zohaib ‘Drake’ Qaiser"],
      url: SITE_URL,
      image: PERSON_IMAGE_URL,
      jobTitle: "Independent Software Developer & International Policy Researcher",
      description: "Zohaib Qaiser is a Lahore-based independent software developer and international policy researcher. Also known as Drake Qaiser, Drake, Call Me Drake, and Zohaib ‘Drake’ Qaiser, he is the founder and CEO of Tadarak, owner of Vista Royal, and an active Model United Nations participant.",
      homeLocation: {
        "@type": "Place",
        name: "Lahore, Pakistan",
        address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "Pakistan" }
      },
      sameAs: SOCIAL_SAME_AS,
      knowsAbout: ["Software development", "International policy research", "Model United Nations", "Youth advocacy", "Maritime law", "Tadarak", "Vista Royal"]
    },
    {
      "@type": isProfilePage ? "ProfilePage" : "WebPage",
      "@id": pageNodeId,
      url: pageUrl,
      name: title,
      description,
      ...(path === "/about" ? {
        primaryImageOfPage: {
          "@type": "ImageObject",
          "@id": `${pageUrl}#primaryimage`,
          url: PERSON_IMAGE_URL,
          contentUrl: PERSON_IMAGE_URL,
          caption: "Zohaib Qaiser, also known as Drake Qaiser, at SA Gardens FC"
        }
      } : {}),
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      ...(article ? { mainEntity: { "@id": `${pageUrl}#article` } } : { mainEntity: { "@id": personId } })
    }
  ];

  if (breadcrumbItems.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumbs`,
      itemListElement: breadcrumbItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: new URL(item.path, SITE_URL).toString()
      }))
    });
  }

  if (article) {
    graph.push({
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      url: new URL(article.url, SITE_URL).toString(),
      headline: article.title,
      description: article.summary,
      datePublished: article.datePublished,
      ...(article.category ? { articleSection: article.category } : {}),
      ...(article.author ? { author: { "@type": "Person", "@id": personId, name: article.author } } : {}),
      isAccessibleForFree: true,
      mainEntityOfPage: { "@id": pageUrl },
      encoding: {
        "@type": "MediaObject",
        contentUrl: new URL(article.pdfUrl, SITE_URL).toString(),
        fileFormat: "application/pdf",
        name: `${article.title} — original PDF`
      }
    });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
