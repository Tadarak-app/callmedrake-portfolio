import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://callmedrake.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Call Me Drake";
export const PERSON_IMAGE_PATH = "/images/zohaib-qaiser-drake-qaiser-sa-gardens-player-of-the-month.webp";
export const PERSON_IMAGE_URL = `${SITE_URL}${PERSON_IMAGE_PATH}`;
export const PERSON_IMAGE_URLS = [PERSON_IMAGE_URL, `${SITE_URL}/images/zohaib-qaiser-sa-gardens-best-player.webp`];
export const HOME_TITLE = "Zohaib Qaiser (Drake Qaiser) | Call Me Drake";
export const HOME_DESCRIPTION = "Zohaib Qaiser (Drake Qaiser) is a Lahore-based policy researcher and Pakistan Today columnist. Read his articles on youth employment and Pakistan's tax policy.";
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

export function pageMetadata(title: string, description: string, path: string, imagePath = PERSON_IMAGE_PATH, imageAlt = "Zohaib Qaiser, known as Drake Qaiser, at SA Gardens FC", openGraphType: "website" | "article" = "website"): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const image = `${SITE_URL}${imagePath}`;
  return {
    title: { absolute: title },
    description,
    keywords: SEO_KEYWORDS,
    alternates: { canonical: url },
    verification: {
      google: "SA4g-G3kkP3HsRTfK1KNKSt1XdL_f-jGbmuq_Xm7bzw"
    },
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
      type: openGraphType,
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: "en_US",
      images: [{ url: image, width: 481, height: 648, alt: imageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}
