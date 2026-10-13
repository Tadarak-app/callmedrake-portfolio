import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Call Me Drake | Zohaib Qaiser",
  description: "The portfolio command center of Zohaib Qaiser — independent developer, policy researcher, and navigator of uncharted ideas.",
  applicationName: "Call Me Drake",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Drake", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" }
    ],
    shortcut: "/icon.svg",
    apple: "/icon-192.png"
  },
  openGraph: { title: "Call Me Drake — Zohaib Qaiser", description: "My course is set for an uncharted sea.", type: "website" }
};

export const viewport: Viewport = { themeColor: "#0b131a", width: "device-width", initialScale: 1, maximumScale: 5 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
