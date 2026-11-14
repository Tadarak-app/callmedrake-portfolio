import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://callmedrake.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Call Me Drake";
export const HOME_TITLE = "Zohaib Qaiser (Drake Qaiser) | Call Me Drake";
export const HOME_DESCRIPTION = "Zohaib Qaiser, also known as Drake Qaiser and Call Me Drake, is a Lahore-based developer, policy researcher, MUN leader, and Pakistan Today columnist.";
export const SEO_KEYWORDS = [
  "Zohaib Qaiser Lahore",
  "Drake Qaiser policy researcher",
  "Call Me Drake developer",
  "Zohaib Qaiser MUN",
  "Tadarak Founder and CEO",
  "Zohaib Qaiser Owner of Vista Royal",
  "Zohaib Qaiser",
  "Drake Qaiser",
  "independent software developer",
  "international policy researcher",
  "Model United Nations",
  "Lahore Pakistan"
];

export const SOCIAL_SAME_AS = [
  "https://www.linkedin.com/in/drake-qaiser/",
  "https://x.com/Bravo7116",
  "https://github.com/Tadarak-app",
  "https://mymun.com/profile/391153/cv",
  "https://www.pakistantoday.com.pk/author/cmu0368is016pmsi7x1z9t9b1"
];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const image = `${SITE_URL}/zohaib-matchday.webp`;
  return {
    title: { absolute: title },
    description,
    keywords: SEO_KEYWORDS,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: "Zohaib Qaiser, known as Drake, in Lahore, Pakistan" }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}
