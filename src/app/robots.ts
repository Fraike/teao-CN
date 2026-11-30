import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Baiduspider", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Baiduspider-render", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Bytespider", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "GPTBot", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "ChatGPT-User", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "ClaudeBot", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Claude-SearchBot", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Claude-User", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "PerplexityBot", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Perplexity-User", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Google-Extended", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "Applebot-Extended", allow: "/", disallow: ["/admin", "/api/"] },
      { userAgent: "CCBot", allow: "/", disallow: ["/admin", "/api/"] },
    ],
    sitemap: "https://www.chinateao.com/sitemap.xml",
  };
}
