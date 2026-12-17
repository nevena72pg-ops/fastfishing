import type { MetadataRoute } from "next";
import { guides } from "@/content/guides";

const baseUrl = "https://fishwithlocals.me";

type BilingualPath = { path: string; defaultLanguage: "en" | "cg"; priority: number };

const publicPages: BilingualPath[] = [
  { path: "/", defaultLanguage: "en", priority: 1 },
  { path: "/partnerships", defaultLanguage: "en", priority: 0.6 },
  { path: "/sea-log", defaultLanguage: "en", priority: 0.6 },
  { path: "/plan", defaultLanguage: "en", priority: 0.7 },
  { path: "/partneri", defaultLanguage: "cg", priority: 0.8 },
  { path: "/za-kapetane", defaultLanguage: "cg", priority: 0.8 },
];

function urls(page: BilingualPath) {
  const base = `${baseUrl}${page.path}`;
  const cg = page.defaultLanguage === "cg" ? base : `${base}?lang=cg`;
  const en = page.defaultLanguage === "en" ? base : `${base}?lang=en`;
  return { cg, en, primary: page.defaultLanguage === "en" ? en : cg };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const bilingual = publicPages.flatMap((page) => {
    const { cg, en, primary } = urls(page);
    const alternates = {
      languages: {
        "cnr-Latn-ME": cg,
        en,
        "x-default": primary,
      },
    };
    return [
      { url: primary, priority: page.priority, changeFrequency: "weekly" as const, alternates },
      { url: page.defaultLanguage === "en" ? cg : en, priority: page.priority, changeFrequency: "weekly" as const, alternates },
    ];
  });
  if (process.env.VERCEL_ENV !== "production" || process.env.FWL_GUIDES_PUBLISHED !== "true") return bilingual;
  return [...bilingual, ...guides.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }))];
}
