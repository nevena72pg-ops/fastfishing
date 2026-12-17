import type { MetadataRoute } from "next";

const baseUrl = "https://fishwithlocals.me";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/api/",
        "/captain/",
        "/conversation/",
        "/inquiry",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
