import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const socialSameAs = [
  process.env.NEXT_PUBLIC_LINKEDIN_URL,
  process.env.NEXT_PUBLIC_FACEBOOK_URL,
  process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  process.env.NEXT_PUBLIC_YOUTUBE_URL,
].filter(Boolean) as string[];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BulkReviewer | Reviews, SEO, Social Growth & Software Services",
    template: "%s | BulkReviewer",
  },
  description: "BulkReviewer helps businesses grow with websites for restaurants, hotels, and every industry, Android app development, Google review growth systems, technical and local SEO, organic social growth, and app testing.",
  keywords: [
    "bulkreviewer",
    "restaurant website design",
    "hotel website design",
    "business website packages",
    "android app development",
    "buy google reviews",
    "technical seo",
    "local seo",
    "organic social growth",
    "instagram growth",
    "youtube subscribers",
    "app testing",
    "software development",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "BulkReviewer",
    title: "BulkReviewer | Websites, Android Apps, Reviews, SEO & Software Services",
    description: "Websites for restaurants, hotels, and every industry from $300. Android apps from $1,500. Google review growth systems, local SEO, and organic social growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BulkReviewer | Websites, Android Apps, Reviews, SEO & Software Services",
    description: "Websites for restaurants, hotels, and every industry from $300. Android apps from $1,500. Google review growth systems, local SEO, and organic social growth.",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "BulkReviewer",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
      },
      description:
        "BulkReviewer helps businesses grow with Google review growth systems, technical and local SEO, organic social growth, app testing, and custom software services.",
      inLanguage: "en",
      areaServed: "Worldwide",
      sameAs: socialSameAs,
      knowsAbout: ["website development", "restaurant websites", "hotel websites", "android app development", "SEO", "local SEO", "review management", "social media growth", "app testing", "software development"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        url: `${siteUrl}/contact`,
        email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
        telephone: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "BulkReviewer",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
