import type { Metadata } from "next";
import { CONFIGURED_SITE_URL, SITE_NAME } from "./site";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const { title, description, path, type = "website" } = opts;
  return {
    title,
    description,
    alternates: CONFIGURED_SITE_URL ? { canonical: path } : undefined,
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
    },
  };
}
