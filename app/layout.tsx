import type { Metadata } from "next";
import { Geist } from "next/font/google";
import {
  chapterName,
  chapterShortName,
  createPageMetadata,
  isPreview,
  siteUrl,
} from "./site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const description =
  "Discover events, workshops, the executive committee and event reports from the IEEE Industry Applications Society student chapter at LBS College of Engineering, Kasaragod.";
const chapterId = new URL("/#chapter", siteUrl).href;
const chapter = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": chapterId,
  name: chapterName,
  alternateName: chapterShortName,
  description,
  url: siteUrl.href,
  logo: new URL("/ias-logo.svg", siteUrl).href,
  parentOrganization: {
    "@type": "Organization",
    name: "IEEE Industry Applications Society",
    url: "https://ias.ieee.org/",
  },
  location: {
    "@type": "Place",
    name: "LBS College of Engineering, Kasaragod",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kasaragod",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
  },
  sameAs: [
    "https://www.instagram.com/ieee.ias.lbscek/",
    "https://www.linkedin.com/showcase/ieee-ias-lbscek/",
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...createPageMetadata(
    "IEEE IAS Student Branch Chapter | LBSCEK, Kasaragod",
    description,
    "/",
  ),
  robots: isPreview ? { index: false, follow: false } : undefined,
  icons: {
    icon: "/ias-stacked-logo.svg",
    shortcut: "/ias-stacked-logo.svg",
    apple: "/ias-stacked-logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(chapter).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
