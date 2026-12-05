import type { MetadataRoute } from "next";
import { isPreview, siteUrl } from "./site";

export default function robots(): MetadataRoute.Robots {
  if (isPreview) {
    return {
      rules: [
        { userAgent: "*", allow: "/" },
        { userAgent: "GPTBot", disallow: "/" },
      ],
    };
  }

  return {
    rules: [
      { userAgent: ["*", "OAI-SearchBot"], allow: "/" },
      { userAgent: "GPTBot", disallow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
