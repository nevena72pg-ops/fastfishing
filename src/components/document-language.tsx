"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { locales, resolveDocumentLocale } from "@/content/i18n";

/** Root layouts persist across client-side navigation; keep the document language in sync. */
export function DocumentLanguage() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = resolveDocumentLocale(pathname, searchParams.get("lang"));
  useEffect(() => {
    document.documentElement.lang = locales[locale].htmlLang;
  }, [locale]);
  return null;
}
