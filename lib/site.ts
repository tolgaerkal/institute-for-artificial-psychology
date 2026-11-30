export const SITE_NAME = "Institute for Artificial Psychology";
export const SITE_SHORT = "IAP";
export const SITE_DESCRIPTION =
  "An independent, interdisciplinary, AI-native research initiative investigating artificial behavior and advancing the scientific foundations of behavioral science under human scientific governance.";

/** Configured public origin, or null if the institutional domain is not yet set. */
export const CONFIGURED_SITE_URL: string | null =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null;

/** Origin used for absolute URLs (OG images, sitemap). Falls back safely. */
export const SITE_URL: string =
  CONFIGURED_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const CONTACT_EMAIL: string | null = process.env.NEXT_PUBLIC_CONTACT_EMAIL || null;

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/research-framework", label: "Research Framework" },
  { href: "/methodology", label: "Methodology" },
  { href: "/publications", label: "Publications" },
  { href: "/partnerships", label: "Partnerships" },
] as const;
