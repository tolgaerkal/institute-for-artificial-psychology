import { disciplines } from "@/content/disciplines";

/** Single source of truth for all public routes (used by sitemap and link checks). */
export const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/research", priority: 0.9 },
  { path: "/research-framework", priority: 0.9 },
  { path: "/methodology", priority: 0.8 },
  { path: "/publications", priority: 0.7 },
  { path: "/partnerships", priority: 0.8 },
  { path: "/founding-thesis", priority: 0.8 },
  { path: "/scientific-foundations", priority: 0.8 },
  ...disciplines.map((d) => ({ path: `/research/${d.slug}`, priority: 0.7 })),
  { path: "/research/artificial-behavioral-dynamics", priority: 0.8 },
  { path: "/research/experiments/001", priority: 0.8 },
  { path: "/ai-safety", priority: 0.7 },
  { path: "/applied-research", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
  { path: "/privacy", priority: 0.2 },
];
