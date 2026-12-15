import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadPublicCaptains } from "@/lib/public-captains";
import { locales, localise, resolveLocale } from "@/content/i18n";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CaptainTrip } from "@/components/captain-trip";
import { CaptainDecemberCalendar } from "@/components/captain-december-calendar";

type Props = { params: Promise<{ slug: string }>; searchParams?: Promise<{ lang?: string | string[] }> };



export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = resolveLocale((await searchParams)?.lang);
  const captain = (await loadPublicCaptains()).find(c => c.slug === slug);
  if (!captain || !captain.introduction) return {};
  const title = localise(captain.name, locale) + " | FishWithLocals";
  const description = localise(captain.introduction, locale);
  const base = "https://fishwithlocals.me/captains/" + slug;
  return {
    title, description,
    alternates: { canonical: base + (locale === "cg" ? "?lang=cg" : ""), languages: { en: base, "cnr-Latn-ME": base + "?lang=cg", "x-default": base } },
    openGraph: { title, description, url: base + (locale === "cg" ? "?lang=cg" : ""), ...(captain.image ? { images: [{ url: new URL(captain.image.src, "https://fishwithlocals.me").href, alt: localise(captain.image.alt, locale) }] } : {}) },
  };
}

export default async function CaptainProfile({ params, searchParams }: Props) {
  const { slug } = await params;
  const locale = resolveLocale((await searchParams)?.lang);
  const cg = locale === "cg";
  const captain = (await loadPublicCaptains()).find(c => c.slug === slug);
  if (!captain || !captain.image || !captain.introduction) notFound();
  const name = localise(captain.name, locale);
  const inquiryHref = "/inquiry?captain=" + encodeURIComponent(name) + (cg ? "&lang=cg" : "");
  return <>
    <a className="skip-link" href="#main-content">{cg ? "Preskoči na sadržaj" : "Skip to content"}</a>
    <SiteHeader locale={locale} languageBasePath={"/captains/" + slug} />
    <main id="main-content" lang={locales[locale].htmlLang} className="page-shell py-12 md:py-20">
      <Link href={cg ? "/?lang=cg#captains" : "/#captains"} className="text-link focus-ring">{cg ? "← Svi kapetani" : "← All captains"}</Link>
      <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start">
        <PhotoPlaceholder className="aspect-[4/5]" image={{ src: captain.image.src, alt: localise(captain.image.alt, locale), objectPosition: captain.image.objectPosition }} label={localise(captain.imageLabel, locale)} tone={captain.tone} priority sizes="(min-width: 768px) 45vw, 100vw" />
        <div>
          <p className="eyebrow">{cg ? "Upoznaj kapetana" : "Meet your captain"} · Montenegro</p>
          <h1 className="section-title mt-4">{name}</h1>
          {captain.location && <p className="mt-3 font-medium">{localise(captain.location, locale)}</p>}
          <p className="mt-5 text-lg leading-8 text-ink/75">{localise(captain.introduction, locale)}</p>
          {captain.languages && <p className="mt-3 text-sm">{localise(captain.languages, locale)}</p>}
          {captain.trip && <CaptainTrip trip={captain.trip} locale={locale} />}
          <section className="mt-8 border border-ink/15 bg-wash p-5">
            <h2 className="text-xl font-semibold">{cg ? "Dogovori dan na moru" : "Arrange your day at sea"}</h2>
            <p className="mt-3 leading-7 text-ink/70">{cg ? "Pitaj kapetana o mjestu polaska, trajanju, cijeni, broju gostiju, opremi i dozvolama. Dostupnost i uslovi potvrđuju se direktno, prema vremenu i stanju mora." : "Ask the captain about departure point, duration, price, group size, equipment and permits. Availability and conditions are confirmed directly, subject to weather and sea conditions."}</p>
            <Link className="button-primary focus-ring mt-5" href={inquiryHref}>{cg ? "Pošalji upit kapetanu" : "Send an inquiry to the captain"} →</Link>
            <p className="mt-3 text-xs text-ink/65">{cg ? "Upit nije rezervacija. Platforma ne naplaćuje proviziju." : "An inquiry is not a booking. No platform commission."}</p>
          </section>
          <CaptainDecemberCalendar captain={name} locale={locale} />
          <Link className="text-link focus-ring mt-8 inline-flex" href={cg ? "/plan?lang=cg" : "/plan"}>{cg ? "Isplaniraj svoj dan na obali" : "Plan your day on the coast"} →</Link>
        </div>
      </div>
    </main>
    <SiteFooter locale={locale} />
  </>;
}
