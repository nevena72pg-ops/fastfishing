import type { MetadataRoute } from "next";

const baseUrl = "https://fishwithlocals.me";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Exact paths and descendants; /captains remains public.
      // /inquiry is a public form: allow crawling so its noindex header can be read.
      // Disallow is crawl guidance only; authentication must protect private content.
      disallow: [
        "/admin$",
        "/admin/",
        "/api$",
        "/api/",
        "/captain$",
        "/captain/",
        "/conversation$",
        "/conversation/",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
