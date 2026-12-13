import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { DocumentLanguage } from "@/components/document-language";
import { locales } from "@/content/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "FishWithLocals — Meet the captains who know the sea",
  description: "Meet personally verified local fishing captains in Bar and Budva, Montenegro.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const requestedLanguage = (await headers()).get("x-fwl-document-lang");
  const htmlLang = requestedLanguage === locales.cg.htmlLang ? locales.cg.htmlLang : locales.en.htmlLang;
  return (
    <html lang={htmlLang}>
      <body>
        <Suspense fallback={null}><DocumentLanguage /></Suspense>
        {children}
      </body>
    </html>
  );
}
