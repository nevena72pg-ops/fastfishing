import type { Locale } from "@/content/i18n";

/**
 * Compliance hold for all public captain offers.
 * Keep true until both pilot captains' documentation and entitlement to offer
 * paid trips have been reviewed and activation has been explicitly approved.
 * This affects public offers and new inquiries only; it does not change records,
 * existing conversations, the captain portal or partner onboarding.
 */
export const CAPTAIN_PUBLICATION_PAUSED: boolean = true;

export function captainPublicationPauseCopy(locale: Locale) {
  return locale === "cg"
    ? {
        title: "Ponude i upiti za ture su privremeno pauzirani.",
        body: "Profili kapetana ostaju dostupni. Ponude i upiti biće aktivirani nakon završetka provjere dokumentacije.",
        back: "Upoznaj kapetane",
      }
    : {
        title: "Trip offers and inquiries are temporarily paused.",
        body: "Captain profiles remain available. Trip offers and inquiries will be activated after the documentation review is completed.",
        back: "Meet the captains",
      };
}
