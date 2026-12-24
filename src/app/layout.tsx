import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
const owner = "Ifechi" + "dere Godson";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: owner + " | Software Developer & AI Builder",
    template: "%s | " + owner
  },
  description: "Portfolio of Ifechidere Godson — software development, AI research, education technology, healthcare technology, and digital media projects.",
  applicationName: owner + " Portfolio",
  keywords: ["Ifechideregodson", "Ifechidere Godson", "Ifechidere", "software developer Nigeria", "web developer", "AI builder", "Next.js developer", "Aster AI Research", "EduBridge", "Godsotv", "Medai"],
  authors: [{ name: owner }],
  creator: owner,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: owner + " Portfolio",
    title: owner + " | Software Developer & AI Builder",
    description: "Explore software, AI research, education, healthcare, and media projects by Ifechidere Godson.",
    url: siteUrl
  },
  twitter: {
    card: "summary_large_image",
    title: owner + " | Software Developer & AI Builder",
    description: "Software development, AI research, education, healthcare, and media projects."
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { canonical: "/" }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b0d12" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ifechidere Godson",
    url: siteUrl,
    jobTitle: "Software Developer and AI Builder",
    knowsAbout: ["Web Development", "Artificial Intelligence", "Research Technology", "Healthcare Technology", "Online Education", "Digital Media"]
  };
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    {children}
  </body></html>;
}
