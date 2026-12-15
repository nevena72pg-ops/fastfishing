import type { TripDetails } from "@/lib/public-captains";
import type { Locale } from "@/content/i18n";

export function CaptainTrip({ trip, locale, compact = false }: { trip: TripDetails; locale: Locale; compact?: boolean }) {
  const cg = locale === "cg";
  const exact = trip.map_latitude != null && trip.map_longitude != null;
  const query = exact ? [trip.map_latitude, trip.map_longitude].join(",") : trip.departure_port + ", Bar, Montenegro";
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  const items = [
    trip.skipper_included && (cg ? "Skiper" : "Skipper"),
    trip.fuel_included && (cg ? "Gorivo" : "Fuel"),
    trip.drinks_included && (cg ? "Piće" : "Drinks"),
    trip.equipment_and_bait && (cg ? "Ribolovna oprema i mamci" : "Fishing equipment and bait"),
  ].filter(Boolean).join(" · ");
  return <section className="mt-5 border-y border-ink/15 py-4">
    <h3 className="font-semibold">{cg ? "Sportski ribolov" : "Sport fishing"}</h3>
    {trip.status === "draft" && <p className="mt-2 text-xs font-medium text-ink/70">{cg ? "Nacrt · okvirni uslovi za provjeru" : "Draft · indicative terms for review"}</p>}
    <p className="mt-3 text-sm">{trip.departure_port} · {cg ? "Plutajući dok" : "Floating dock"} {trip.meeting_point}</p>
    <a className="text-link focus-ring mt-2 inline-block text-sm" href={mapUrl} target="_blank" rel="noopener noreferrer">{cg ? "Otvori mapu" : "Open map"} ↗</a>
    {!exact && <p className="mt-1 text-xs text-ink/65">{cg ? "Mapa označava marinu, ne tačan vez." : "Map shows the marina, not the exact berth."}</p>}
    <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
      <div><dt className="text-xs text-ink/65">{cg ? "Najviše gostiju" : "Max guests"}</dt><dd className="mt-1 font-semibold">{trip.max_guests}</dd></div>
      <div><dt className="text-xs text-ink/65">{cg ? "Trajanje" : "Duration"}</dt><dd className="mt-1 font-semibold">{trip.duration_hours} {cg ? "sati" : "hours"}</dd></div>
      <div><dt className="text-xs text-ink/65">{cg ? "Po turi" : "Per trip"}</dt><dd className="mt-1 font-semibold">€{trip.price_eur}</dd></div>
    </dl>
    <p className="mt-4 text-sm"><strong>{cg ? "Uključeno:" : "Included:"}</strong> {items}</p>
    {!compact && <p className="mt-3 text-sm leading-6 text-ink/70">{cg ? "Poštujemo minimalne mjere, lovostaje i propise o dozvolama. Podstičemo catch & release. Pravila zadržavanja ulova potvrđuju se prije izlaska na more. Ulov nije garantovan." : "We respect minimum sizes, closed seasons and permit requirements. Catch & release is encouraged. Catch retention rules are confirmed before departure. A catch is not guaranteed."}</p>}
  </section>;
}
