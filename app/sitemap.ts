import type { MetadataRoute } from "next";
import { detailEvents } from "./data/events";
import { isPreview, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) return [];

  return ["/", "/events", ...detailEvents.map(({ slug }) => `/events/${slug}`)].map(
    (path) => ({ url: new URL(path, siteUrl).href }),
  );
}
