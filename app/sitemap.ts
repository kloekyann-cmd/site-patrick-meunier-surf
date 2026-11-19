import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const anchors = ["", "#services", "#atelier", "#galerie", "#contact"];

  return anchors.map((anchor, i) => ({
    url: `${SITE_URL}/${anchor}`,
    lastModified,
    changeFrequency: "monthly",
    priority: i === 0 ? 1 : 0.7,
  }));
}
