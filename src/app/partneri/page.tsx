import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Founding Partners 2027 | FishWithLocals",
  description: "Postanite osnivački partner FishWithLocals mreže za 2027. godinu. Direktan kontakt sa gostima, bez provizije.",
};

const copy = {
  cg: {
    eyebrow: "FishWithLocals · Founding Partners 2027",
    title: "Budite dio njihovog odmora.",
    subtitle: "Turistička sezona počinje mnogo prije ljeta.",
    intro: "FishWithLocals je digitalna platforma za turizam i lokalna iskustva. Povezujemo međunarodne goste sa lokalnim kapetanima i poslovnim partnerima u Crnoj Gori.",
    priceLabel: "Posebna cijena za prve partnere",
    pricePeriod: "godišnje tokom prve dvije godine",
    benefitsTitle: "Vaše poslovanje. Međunarodna publika.",
    benefits: [
      ["Dvojezični profil", "Predstavite svoju ponudu gostima na crnogorskom i engleskom jeziku."],
      ["Direktan kontakt", "Gosti stupaju u kontakt direktno sa vama, bez posredovanja u rezervaciji."],
      ["Bez provizije", "Ne naplaćujemo procenat od usluga niti preuzimamo plaćanja gostiju."],
      ["Prisutnost na mapi", "Vaše poslovanje nalazi se u mreži lokalnih partnera."],
      ["QR link i promocija", "Podijelite profil putem QR linka i budite povremeno predstavljeni na našim mrežama."],
      ["Founding Partner 2027", "Oznaka prvog partnera i povlašćena cijena tokom prve dvije godine."],
    ],
    closing: "Postanite naš partner.",
    closingText: "Pošaljite nam poruku i razgovaraćemo o predstavljanju vašeg poslovanja na platformi.",
    cta: "Postanite naš partner",
    skip: "Preskoči na sadržaj",
  },
  en: {
    eyebrow: "FishWithLocals · Founding Partners 2027",
    title: "Be part of their holiday.",
    subtitle: "The tourist season starts long before summer.",
    intro: "FishWithLocals is a digital platform for tourism and local experiences, connecting international visitors with local captains and businesses in Montenegro.",
    priceLabel: "Special rate for founding partners",
    pricePeriod: "per year for the first two years",
    benefitsTitle: "Your business. An international audience.",
    benefits: [
      ["Bilingual profile", "Present your business in Montenegrin and English."],
      ["Direct contact", "Guests contact your business directly, with no booking intermediary."],
      ["No commission", "We take no percentage of your services and do not collect guests' payments."],
      ["Map presence", "Help visitors find your business through our local partner network."],
      ["QR link and promotion", "Share your profile with a QR link and receive periodic social media features."],
      ["Founding Partner 2027", "Founding partner recognition and the preferential rate for two years."],
    ],
    closing: "Become our partner.",
    closingText: "Send us an email to discuss how your business can be presented on FishWithLocals.",
    cta: "Become our partner",
    skip: "Skip to content",
  },
} as const;

export default async function FoundingPartnersPage({ searchParams }: { searchParams?: Promise<{ lang?: string | string[] }> }) {
  const rawLang = (await searchParams)?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang;
  const locale = lang === "en" ? "en" : "cg";
  const t = copy[locale];
  const email = "partnership@fishwithlocals.me";
  const subject = locale === "cg" ? "FishWithLocals – Founding Partner 2027" : "FishWithLocals – Founding Partner 2027 inquiry";
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <SiteHeader locale={locale} languageBasePath="/partneri" />
      <main id="main-content" lang={locale === "cg" ? "cnr-Latn-ME" : "en-GB"}>
        <section className="page-shell py-16 md:py-24">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-sans text-[clamp(2.8rem,6vw,5.5rem)] font-bold leading-[1.04] tracking-tight">{t.title}</h1>
          <p className="mt-7 max-w-3xl text-xl font-semibold">{t.subtitle}</p>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/75">{t.intro}</p>
          <div className="mt-8 inline-flex flex-wrap items-baseline gap-3 border border-ink/15 bg-sand px-7 py-6">
            <div><p className="text-sm font-semibold">{t.priceLabel}</p><p className="mt-1 text-5xl font-bold">69 €</p></div>
            <p className="max-w-xs text-sm leading-6">{t.pricePeriod}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mailto} className="button-primary focus-ring">{t.cta}</a>
            <a className="focus-ring border border-ink/20 px-5 py-3 text-sm font-semibold" href={locale === "cg" ? "/partneri?lang=en" : "/partneri?lang=cg"}>{locale === "cg" ? "Read in English" : "Čitajte na crnogorskom"}</a>
          </div>
        </section>
        <section className="bg-wash py-16 md:py-24">
          <div className="page-shell">
            <h2 className="section-title">{t.benefitsTitle}</h2>
            <div className="mt-9 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-3">
              {t.benefits.map(([heading, detail], index) => (
                <article key={heading} className="bg-canvas p-7">
                  <p className="eyebrow text-rust">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 text-xl font-bold">{heading}</h3>
                  <p className="mt-3 leading-7 text-ink/70">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="page-shell py-16 md:py-24">
          <h2 className="section-title">{t.closing}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">{t.closingText}</p>
          <a href={mailto} className="button-primary focus-ring mt-7">{t.cta}</a>
          <p className="mt-4"><a href={`mailto:${email}`} className="text-link focus-ring">{email}</a></p>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
