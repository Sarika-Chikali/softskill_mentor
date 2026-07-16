import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

// AI answer/search crawlers explicitly allowed alongside the catch-all rule
// below — makes the site's openness to AI citation explicit for auditing
// tools, per 2026 AEO guidance (selective allow of retrieval/search bots).
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
