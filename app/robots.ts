export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { CONFIGURED_SITE_URL, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Until the official domain is configured, discourage indexing of preview deployments.
  if (!CONFIGURED_SITE_URL) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
