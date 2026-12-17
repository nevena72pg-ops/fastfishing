import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { resolveLocale, locales } from "@/content/i18n";

export async function generateMetadata({ searchParams }: { searchParams?: Promise<{lang?: string | string[]}> }): Promise<Metadata> {
  const locale = resolveLocale((await searchParams)?.lang);
  return seoMetadata({
    path: "/partnerships",
    locale,
    title: locale === "cg" ? "Sponzorstva i saradnja sa brendovima | FishWithLocals" : "Marine Brand Partnerships in Montenegro | FishWithLocals",
    description: locale === "cg"
      ? "Autentični sadržaji, terenska testiranja ribolovne i nautičke opreme i saradnja sa lokalnim kapetanima na Jadranu."
      : "Partner with local fishing captains in Montenegro for authentic marine content, equipment field tests and Adriatic brand storytelling.",
  });
}

const copy = {
  en: {
    eyebrow: "FishWithLocals · Brand Partnerships 2027",
    title: "The Adriatic is our studio.",
    subtitle: "Real fishermen. Real conditions. Real stories.",
    intro: "We invite fishing and marine brands to collaborate with local captains in Montenegro through authentic product storytelling, field-based content and responsible fishing.",
    cta: "Become a partner",
    photo: "Fishing rods on the Adriatic near Bar",
    opportunities: "Let's create something real.",
    cards: [
      ["Brand storytelling", "Original short-form videos, photography and product stories created on the Adriatic, not in a studio."],
      ["Field testing", "Show how your equipment performs in real fishing conditions, with honest feedback from local fishermen."],
      ["Marine awareness", "Support responsible fishing and educational content about our sea, including the FishWithLocals Sea Log."],
      ["Founding partners", "Explore a longer-term commercial collaboration shaped around your brand and the 2027 season."],
    ],
    categories: "Who we would like to work with",
    categoryText: "Fishing tackle and reels · Marine engines · Nautical electronics · Outdoor and marine equipment",
    pilot: "Start with a pilot campaign.",
    pilotText: "Together we define the concept, deliverables, content usage rights and budget before production. Paid collaborations will be clearly disclosed. We offer original content and local expertise rather than guaranteed audience reach.",
    contact: "Your brand. Our sea.",
    proposal: "Request our 2027 partnership proposal",
    skip: "Skip to content",
  },
  cg: {
    eyebrow: "FishWithLocals · Komercijalna partnerstva 2027",
    title: "Jadran je naš studio.",
    subtitle: "Pravi ribari. Stvarni uslovi. Autentične priče.",
    intro: "Pozivamo brendove ribolovne i nautičke opreme na saradnju sa lokalnim kapetanima u Crnoj Gori kroz autentične priče o proizvodima, terenski sadržaj i odgovoran ribolov.",
    cta: "Postanite partner",
    photo: "Ribolovni štapovi na Jadranu kod Bara",
    opportunities: "Stvorimo nešto autentično.",
    cards: [
      ["Priče o brendovima", "Originalni kratki video-snimci, fotografije i priče o proizvodima nastale na Jadranu, a ne u studiju."],
      ["Terensko testiranje", "Predstavite svoju opremu u stvarnim uslovima ribolova, uz iskrene utiske lokalnih ribara."],
      ["Briga o moru", "Podržite odgovoran ribolov i edukativne sadržaje o moru, uključujući naš Dnevnik mora."],
      ["Prvi komercijalni partneri", "Razvijmo dugoročnu komercijalnu saradnju prilagođenu vašem brendu i sezoni 2027."],
    ],
    categories: "Sa kim želimo da sarađujemo",
    categoryText: "Ribolovni pribor i mašinice · Brodski motori · Nautička elektronika · Oprema za more i boravak u prirodi",
    pilot: "Počnimo pilot kampanjom.",
    pilotText: "Prije produkcije zajedno definišemo koncept, sadržaj, prava korišćenja i budžet. Plaćena saradnja biće jasno označena. Nudimo originalni sadržaj i lokalno znanje, a ne garantovani broj pregleda.",
    contact: "Vaš brend. Naše more.",
    proposal: "Zatražite ponudu za partnerstvo 2027",
    skip: "Preskoči na sadržaj",
  },
};

export default async function PartnershipsPage({ searchParams }: { searchParams?: Promise<{ lang?: string | string[] }> }) {
  const locale = resolveLocale((await searchParams)?.lang);
  const t = copy[locale];
  const email = "partnership@fishwithlocals.me";
  const proposalHref = "mailto:" + email + "?subject=" + encodeURIComponent(locale === "cg" ? "FWL – ponuda za partnerstvo 2027" : "FWL – Brand Partnership 2027");
  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <SiteHeader locale={locale} languageBasePath="/partnerships" />
      <main id="main-content" lang={locales[locale].htmlLang}>
        <section className="page-shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-5 max-w-[13ch] font-serif text-[clamp(3rem,6vw,6rem)] leading-[0.98] tracking-[-0.05em]">{t.title}</h1>
            <p className="mt-6 text-xl font-semibold">{t.subtitle}</p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-ink/72">{t.intro}</p>
            <a className="button-primary focus-ring mt-8" href="#partner-contact">{t.cta} →</a>
          </div>
          <PhotoPlaceholder className="aspect-[4/3]" image={{src:"/images/home/experience-bar-stap-penudlanje.jpg",alt:t.photo}} label={t.photo} tone="sea" priority sizes="(min-width: 1024px) 48vw, 100vw" />
        </section>
        <section className="bg-wash py-16 md:py-24">
          <div className="page-shell">
            <h2 className="section-title">{t.opportunities}</h2>
            <div className="mt-10 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-2">
              {t.cards.map(([title, body], i) => <article key={title} className="bg-canvas p-8 md:p-10"><p className="eyebrow text-rust">0{i+1}</p><h3 className="mt-4 text-2xl font-semibold">{title}</h3><p className="mt-4 leading-7 text-ink/70">{body}</p></article>)}
            </div>
          </div>
        </section>
        <section className="page-shell grid gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div><h2 className="text-3xl font-semibold tracking-tight">{t.categories}</h2><p className="mt-5 text-lg leading-8 text-ink/72">{t.categoryText}</p></div>
          <div><h2 className="text-3xl font-semibold tracking-tight">{t.pilot}</h2><p className="mt-5 text-lg leading-8 text-ink/72">{t.pilotText}</p></div>
        </section>
        <section id="partner-contact" className="bg-sand py-16 md:py-24">
          <div className="page-shell"><h2 className="section-title">{t.contact}</h2><a className="button-primary focus-ring mt-8" href={proposalHref}>{t.proposal} →</a><p className="mt-5 break-words"><a className="text-link focus-ring" href={"mailto:"+email}>{email}</a></p></div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
