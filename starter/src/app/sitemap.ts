import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/terms", "/privacy", "/contact"].map((path) => ({ url: `${site.url}${path}` }));
}
