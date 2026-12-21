import Link from "next/link";
import type { Locale } from "@/content/i18n";
import { CAPTAIN_PUBLICATION_PAUSED } from "@/lib/captain-publication";

/**
 * December 2026 is open for *inquiries* for Feta and Baćko.
 * This is NOT a live availability feed or a confirmed reservation.
 * The calendar automatically disappears after the month has passed.
 */
export function CaptainDecemberCalendar({ captain, locale }: { captain: string; locale: Locale }) {
  if (CAPTAIN_PUBLICATION_PAUSED) return null;

  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Podgorica",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  if (today > "2026-12-31") return null;

  const cg = locale === "cg";
  const weekdays = cg
    ? ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const firstDayOffset = (new Date(Date.UTC(2026, 11, 1)).getUTCDay() + 6) % 7;
  const allDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <section className="mt-7 border-t border-ink/15 pt-5" aria-label={cg ? "Kalendar upita za decembar 2026" : "December 2026 inquiry calendar"}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-sans text-base font-bold text-ink">{cg ? "Decembar 2026." : "December 2026"}</h4>
        <span className="text-xs font-semibold text-moss">{cg ? "Otvoren za upite" : "Open for inquiries"}</span>
      </div>
      <p className="mt-2 text-sm leading-6 text-ink/65">
        {cg
          ? "Kapetan je slobodan za dogovor tokom decembra. Izaberi željeni dan i pošalji upit."
          : "The captain is available to discuss trips in December. Choose a preferred day and send an inquiry."}
      </p>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center">
        {weekdays.map((day) => (
          <span key={day} className="py-1 text-[0.65rem] font-semibold text-ink/55">{day}</span>
        ))}
        {Array.from({ length: firstDayOffset }, (_, i) => (
          <span key={`blank-${i}`} aria-hidden="true" />
        ))}
        {allDays.map((day) => {
          const date = `2026-12-${String(day).padStart(2, "0")}`;
          const inPast = date < today;
          if (inPast) {
            return <span key={day} className="flex aspect-square items-center justify-center text-xs text-ink/30" aria-label={cg ? `${day}. decembar, prošao` : `December ${day}, past`}>{day}</span>;
          }
          const params = new URLSearchParams({ captain, date });
          if (cg) params.set("lang", "cg");
          return (
            <Link
              key={day}
              href={`/inquiry?${params.toString()}`}
              aria-label={cg ? `Pošalji upit za ${day}. decembar` : `Inquire about December ${day}`}
              title={cg ? "Izaberi dan i pošalji upit" : "Select the day and send an inquiry"}
              className="focus-ring flex aspect-square min-h-9 items-center justify-center border border-ink/15 bg-wash/65 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
            >
              {day}
            </Link>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-5 text-ink/55">
        {cg
          ? "Odabir datuma nije rezervacija. Kapetan potvrđuje termin prema vremenu na moru i drugim obavezama."
          : "Selecting a date does not reserve a trip. The captain confirms dates based on sea conditions and other commitments."}
      </p>
    </section>
  );
}
