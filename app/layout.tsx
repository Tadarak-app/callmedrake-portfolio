import type { Metadata, Viewport } from "next";
import { PwaRegistration } from "@/components/pwa-registration";
import { HOME_DESCRIPTION, HOME_TITLE, PERSON_IMAGE_PATH, SEO_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";
import "leaflet/dist/leaflet.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: '%s | Zohaib Qaiser — Call Me Drake'
  },
  description: HOME_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: "Zohaib Qaiser", url: SITE_URL }],
  creator: "Zohaib Qaiser",
  publisher: "Zohaib Qaiser",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Drake", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/favicon-callmedrake-v2.ico", sizes: "any", type: "image/x-icon" },
      { url: "/turban-mark-v2.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" }
    ],
    shortcut: "/favicon-callmedrake-v2.ico",
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }]
  },
  alternates: { canonical: SITE_URL },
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
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
    images: [{ url: PERSON_IMAGE_PATH, width: 481, height: 648, alt: "Zohaib Qaiser at SA Gardens FC after earning Player of the Month recognition" }]
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [PERSON_IMAGE_PATH]
  }
};

export const viewport: Viewport = {
  themeColor: "#0b131a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PwaRegistration />{children}</body></html>;
}
