import type { Locale } from "@/content/i18n";

export const collaborationCopy = {
  cg: {
    nav: "Saradnja",
    title: "Budimo partneri na crnogorskoj obali.",
    items: [
      { title: "Kapetani", description: "Vaš brod. Vaši gosti. Vaša pravila.", href: "/za-kapetane" },
      { title: "Poslovni partneri", description: "Smještaj, restorani, vinarije i lokalna iskustva.", href: "/partneri" },
      { title: "Brendovi i sponzori", description: "Sponzorstva, promocija i zajednički projekti.", href: "/partnerships?lang=cg" },
    ],
  },
  en: {
    nav: "Work with us",
    title: "Partner with us on the Montenegrin coast.",
    items: [
      { title: "Captains", description: "Your boat. Your guests. Your rules.", href: "/za-kapetane?lang=en" },
      { title: "Business partners", description: "Accommodation, restaurants, wineries and local experiences.", href: "/partneri?lang=en" },
      { title: "Brands and sponsors", description: "Sponsorships, promotion and joint projects.", href: "/partnerships" },
    ],
  },
} as const;

export function collaborationHref(locale: Locale) {
  return locale === "cg" ? "/?lang=cg#collaboration" : "/#collaboration";
}
