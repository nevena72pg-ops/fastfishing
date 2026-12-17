import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DayPlanner } from "@/components/day-planner";
import { destinations } from "@/content/home";
import { locales, localise, resolveLocale } from "@/content/i18n";

export async function generateMetadata({ searchParams }: { searchParams?: Promise<{ lang?: string | string[] }> }): Promise<Metadata> {
  const locale = resolveLocale((await searchParams)?.lang);
  return seoMetadata({
    path: "/plan",
    locale,
    title: locale === "cg" ? "Isplanirajte dan na crnogorskoj obali | FishWithLocals" : "Plan Your Day on the Montenegro Coast | FishWithLocals",
    description: locale === "cg"
      ? "Istražite destinacije, ribolov i lokalna iskustva na crnogorskoj obali i napravite sopstveni plan."
      : "Explore coastal destinations, fishing and local experiences to plan a flexible day in Montenegro.",
  });
}

export default async function PlanPage({ searchParams }: { searchParams?: Promise<{ lang?: string | string[] }> }) {
  const locale = resolveLocale((await searchParams)?.lang);
  const cg = locale === "cg";
  const cities = destinations.map(d => ({
    id: d.slug, name: localise(d.name, locale), description: localise(d.description, locale), pilot: !!d.pilot,
  }));
  return <>
    <a className="skip-link" href="#main-content">{cg ? "Preskoči na sadržaj" : "Skip to content"}</a>
    <SiteHeader locale={locale} languageBasePath="/plan" />
    <main id="main-content" lang={locales[locale].htmlLang} className="page-shell py-12 md:py-20">
      <p className="eyebrow">{cg ? "FishWithLocals · Crnogorska obala" : "FishWithLocals · Montenegro coast"}</p>
      <h1 className="section-title mt-4">{cg ? "Isplaniraj svoj dan." : "Plan your day."}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/75">{cg ? "Izaberi destinaciju, istraži obalu i sastavi svoj dan na moru i kopnu. Bez rezervacija i provizija platforme." : "Choose a destination, explore the coast and put together your own day at sea and on shore. No bookings or platform commissions."}</p>
      <DayPlanner cities={cities} locale={locale} />
    </main>
    <SiteFooter locale={locale} />
  </>;
}
