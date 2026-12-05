import type { Metadata } from "next";

export const chapterName =
  "IEEE Industry Applications Society Student Branch Chapter, LBS College of Engineering, Kasaragod";
export const chapterShortName = "IEEE IAS LBSCEK";

const canonicalUrl = new URL(
  process.env.SITE_URL ?? "https://ieeeiaslbscek.vercel.app",
);
if (
  canonicalUrl.protocol !== "https:" ||
  canonicalUrl.href !== `${canonicalUrl.origin}/`
) {
  throw new Error("SITE_URL must be an HTTPS origin");
}

export const siteUrl = canonicalUrl;

// Vercel must expose VERCEL_ENV to the build for preview indexing to be disabled.
export const isPreview =
  process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_ENV === "development";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: chapterShortName,
      title,
      description,
      url: path,
      locale: "en_IN",
      images: [
        {
          url: "/ias-social.jpg",
          width: 1200,
          height: 630,
          alt: "IEEE Industry Applications Society logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/ias-social.jpg"],
    },
  };
}
