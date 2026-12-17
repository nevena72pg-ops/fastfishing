import type { Metadata } from "next";
import type { Locale } from "@/content/i18n";

const origin = "https://fishwithlocals.me";

export function seoMetadata({
  path,
  locale,
  defaultLocale = "en",
  title,
  description,
}: {
  path: string;
  locale: Locale;
  defaultLocale?: Locale;
  title: string;
  description: string;
}): Metadata {
  const base = `${origin}${path}`;
  const pageUrl = locale === defaultLocale ? base : `${base}?lang=${locale}`;
  const cgUrl = defaultLocale === "cg" ? base : `${base}?lang=cg`;
  const enUrl = defaultLocale === "en" ? base : `${base}?lang=en`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        "cnr-Latn-ME": cgUrl,
        en: enUrl,
        "x-default": base,
      },
    },
    openGraph: {
      type: "website",
      siteName: "FishWithLocals",
      title,
      description,
      url: pageUrl,
      locale: locale === "cg" ? "cnr_ME" : "en_GB",
    },
  };
}
