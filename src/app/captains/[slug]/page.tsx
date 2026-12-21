import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { captains } from "@/content/home";
import { locales, localise, resolveLocale } from "@/content/i18n";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CaptainDecemberCalendar } from "@/components/captain-december-calendar";

import { captainServiceHeaders } from "@/lib/captain-session";
import { CAPTAIN_PUBLICATION_PAUSED, captainPublicationPauseCopy } from "@/lib/captain-publication";

type TripDetails = {
  departure_port: string;
  meeting_point: string;
  map_latitude: number | null;
  map_longitude: number | null;
  max_guests: number;
  duration_hours: number;
  price_eur: number;
  skipper_included: boolean;
  fuel_included: boolean;
  drinks_included: boolean;
};

async function loadFetaTrip(): Promise<TripDetails | null> {
  const url = process.env.SUPABASE_URL;
  if (!url || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  const query = new URLSearchParams({
    select: "departure_port,meeting_point,map_latitude,map_longitude,max_guests,duration_hours,price_eur,skipper_included,fuel_included,drinks_included,captains!inner(slug)",
    "captains.slug": "eq.feta",
    status: "eq.approved",
    limit: "1",
  });
  try {
    const response = await fetch(url.replace(/\/$/, "") + "/rest/v1/captain_trip_details?" + query, {
      headers: captainServiceHeaders(), cache: "no-store",
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as TripDetails[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

function FetaTrip({ trip, cg }: { trip: TripDetails; cg: boolean }) {
  const includes = [
    trip.skipper_included && (cg ? "Skiper" : "Skipper"),
    trip.fuel_included && (cg ? "Gorivo" : "Fuel"),
    trip.drinks_included && (cg ? "Piće" : "Drinks"),
  ].filter(Boolean).join(", ");
  const precise = trip.map_latitude !== null && trip.map_longitude !== null;
  const mapQuery = precise ? trip.map_latitude + "," + trip.map_longitude : trip.departure_port + ", Montenegro";
  const mapHref = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
  return (
    <section aria-labelledby="trip-details-heading" className="mt-8 border border-ink/15 p-5 sm:p-6">
      <h2 id="trip-details-heading" className="text-xl font-semibold">{cg ? "Ribolovna tura" : "Fishing trip"}</h2>
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div><dt className="text-ink/65">{cg ? "Mjesto polaska" : "Departure port"}</dt><dd className="mt-1 font-semibold">{trip.departure_port}</dd></div>
        <div><dt className="text-ink/65">{cg ? "Mjesto susreta" : "Meeting point"}</dt><dd className="mt-1 font-semibold">{trip.meeting_point}{trip.meeting_point === "G2" ? (cg ? " – plutajući dok" : " – floating dock") : ""}</dd></div>
        <div><dt className="text-ink/65">{cg ? "Kapacitet" : "Capacity"}</dt><dd className="mt-1 font-semibold">{cg ? "Do " : "Up to "}{trip.max_guests}{cg ? " gosta" : " guests"}</dd></div>
        <div><dt className="text-ink/65">{cg ? "Trajanje" : "Duration"}</dt><dd className="mt-1 font-semibold">{trip.duration_hours}{cg ? " sati" : " hours"}</dd></div>
        <div className="col-span-2"><dt className="text-ink/65">{cg ? "Cijena po turi" : "Price per trip"}</dt><dd className="mt-1 text-3xl font-semibold">{new Intl.NumberFormat(cg ? "sr-Latn-ME" : "en-GB", { maximumFractionDigits: 2 }).format(Number(trip.price_eur))} €</dd></div>
        {includes && <div className="col-span-2"><dt className="text-ink/65">{cg ? "Uključeno u cijenu" : "Included in the price"}</dt><dd className="mt-1 font-semibold">{includes}</dd></div>}
      </dl>
      <a className="text-link focus-ring mt-5 inline-flex" href={mapHref} target="_blank" rel="noopener noreferrer">{precise ? (cg ? "Prikaži mjesto susreta na mapi" : "View meeting point on map") : (cg ? "Prikaži Marinu Bar na mapi" : "View Marina Bar on map")} ↗</a>
      {!precise && <p className="mt-2 text-xs text-ink/65">{cg ? "Mapa prikazuje marinu. Tačno mjesto susreta potvrđuje kapetan." : "The map shows the marina. Confirm the exact meeting point with the captain."}</p>}
      <p className="mt-4 text-sm leading-6 text-ink/70">{cg ? "Termin i uslovi potvrđuju se direktno sa kapetanom, u zavisnosti od vremena i stanja mora." : "Confirm availability and conditions directly with the captain, subject to weather and sea conditions."}</p>
    </section>
  );
}

type Props = { params: Promise<{ slug: string }>; searchParams?: Promise<{ lang?: string | string[] }> };

export function generateStaticParams() {
  return captains.flatMap(c => c.slug ? [{ slug: c.slug }] : []);
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = resolveLocale((await searchParams)?.lang);
  const captain = captains.find(c => c.slug === slug);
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
  const captain = captains.find(c => c.slug === slug);
  if (!captain || !captain.image || !captain.introduction) notFound();
  const name = localise(captain.name, locale);
  const inquiryHref = "/inquiry?captain=" + encodeURIComponent(name) + (cg ? "&lang=cg" : "");
  const trip = !CAPTAIN_PUBLICATION_PAUSED && slug === "feta" ? await loadFetaTrip() : null;
  const pauseCopy = captainPublicationPauseCopy(locale);
  return <>
    <a className="skip-link" href="#main-content">{cg ? "Preskoči na sadržaj" : "Skip to content"}</a>
    <SiteHeader locale={locale} languageBasePath={"/captains/" + slug} />
    <main id="main-content" lang={locales[locale].htmlLang} className="page-shell py-12 md:py-20">
      <Link href={cg ? "/?lang=cg#captains" : "/#captains"} className="text-link focus-ring">{cg ? "← Svi kapetani" : "← All captains"}</Link>
      <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start">
        <PhotoPlaceholder className="aspect-[4/5]" image={{ src: captain.image.src, alt: localise(captain.image.alt, locale), objectPosition: captain.image.objectPosition }} label={localise(captain.imageLabel, locale)} tone={captain.tone} priority sizes="(min-width: 768px) 45vw, 100vw" />
        <div>
          <p className="eyebrow">{cg ? "Upoznaj kapetana" : CAPTAIN_PUBLICATION_PAUSED ? "Meet the captain" : "Meet your captain"} · Montenegro</p>
          <h1 className="section-title mt-4">{name}</h1>
          {captain.location && <p className="mt-3 font-medium">{localise(captain.location, locale)}</p>}
          <p className="mt-5 text-lg leading-8 text-ink/75">{localise(captain.introduction, locale)}</p>
          {captain.languages && <p className="mt-3 text-sm">{localise(captain.languages, locale)}</p>}
          {CAPTAIN_PUBLICATION_PAUSED ? (
            <section className="mt-8 border border-ink/15 bg-wash p-5">
              <h2 className="text-xl font-semibold">{pauseCopy.title}</h2>
              <p className="mt-3 leading-7 text-ink/70">{pauseCopy.body}</p>
            </section>
          ) : <>
          {trip && <FetaTrip trip={trip} cg={cg} />}
          <section className="mt-8 border border-ink/15 bg-wash p-5">
            <h2 className="text-xl font-semibold">{cg ? "Dogovori dan na moru" : "Arrange your day at sea"}</h2>
            <p className="mt-3 leading-7 text-ink/70">{cg ? "Pitaj kapetana o mjestu polaska, trajanju, cijeni, broju gostiju, opremi i dozvolama. Dostupnost i uslovi potvrđuju se direktno, prema vremenu i stanju mora." : "Ask the captain about departure point, duration, price, group size, equipment and permits. Availability and conditions are confirmed directly, subject to weather and sea conditions."}</p>
            <Link className="button-primary focus-ring mt-5" href={inquiryHref}>{cg ? "Pošalji upit kapetanu" : "Send an inquiry to the captain"} →</Link>
            <p className="mt-3 text-xs text-ink/65">{cg ? "Upit nije rezervacija. Platforma ne naplaćuje proviziju." : "An inquiry is not a booking. No platform commission."}</p>
          </section>
          <CaptainDecemberCalendar captain={name} locale={locale} />
          </>}
          <Link className="text-link focus-ring mt-8 inline-flex" href={cg ? "/plan?lang=cg" : "/plan"}>{cg ? "Isplaniraj svoj dan na obali" : "Plan your day on the coast"} →</Link>
        </div>
      </div>
    </main>
    <SiteFooter locale={locale} />
  </>;
}
