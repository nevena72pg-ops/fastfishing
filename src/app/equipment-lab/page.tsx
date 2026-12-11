import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { locales, resolveLocale } from "@/content/i18n";

export const metadata: Metadata = {
  title: "Equipment Lab | FishWithLocals",
  description: "Field-based marine and fishing equipment stories from Montenegro's Adriatic coast.",
};

const copy = {
 en: {
  title:"Equipment Lab", tagline:"Real equipment. Real conditions. Honest feedback.",
  intro:"A FishWithLocals initiative to document how fishing and marine equipment is used on the Adriatic, together with local captains. We are developing our first field-testing collaborations.",
  categories:[["Marine engines","Practical observations on handling, reliability and everyday operation."],["Fishing tackle","Rods, reels and lures used in real fishing situations."],["Marine electronics","Navigation and fish-finding equipment in everyday use."],["Safety and accessories","Practical equipment for responsible days on the water."]],
  method:"How we work", steps:[["Agree the scope","Define the equipment, intended use, conditions, safety requirements and deliverables before testing."],["Document real use","Record conditions, duration, observations and limitations with original photos or video."],["Publish transparently","Distinguish observations from manufacturer specifications and clearly disclose paid or equipment-supported collaborations."]],
  note:"No field-test reports have been published yet. We do not claim laboratory certification, endorse untested products or guarantee positive findings. All tests depend on safe conditions and applicable rules.",
  cta:"Propose a pilot collaboration", back:"Explore brand partnerships",
  alt:"Fishing rod on the Adriatic near Bar"
 },
 cg: {
  title:"Equipment Lab", tagline:"Prava oprema. Stvarni uslovi. Iskreni utisci.",
  intro:"Inicijativa FishWithLocals za dokumentovanje upotrebe ribolovne i nautičke opreme na Jadranu, zajedno sa lokalnim kapetanima. Razvijamo prve saradnje za terenska testiranja.",
  categories:[["Brodski motori","Praktična opažanja o upravljanju, pouzdanosti i svakodnevnom radu."],["Ribolovni pribor","Štapovi, mašinice i varalice u stvarnim situacijama."],["Nautička elektronika","Navigacija i uređaji za pronalaženje ribe u svakodnevnoj upotrebi."],["Bezbjednost i dodatna oprema","Praktična oprema za odgovoran boravak na moru."]],
  method:"Kako radimo", steps:[["Dogovor o obimu","Prije testiranja definišemo opremu, namjenu, uslove, zahtjeve bezbjednosti i sadržaj."],["Dokumentovanje stvarne upotrebe","Bilježimo uslove, trajanje, utiske i ograničenja uz originalne fotografije ili video."],["Transparentno objavljivanje","Razlikujemo opažanja od specifikacija proizvođača i jasno označavamo plaćenu saradnju ili podršku u opremi."]],
  note:"Još nijesmo objavili izvještaje o terenskom testiranju. Ne nudimo laboratorijsku sertifikaciju, ne preporučujemo neprovjerene proizvode i ne garantujemo pozitivne nalaze. Testiranje zavisi od bezbjednih uslova i važećih pravila.",
  cta:"Predložite pilot saradnju", back:"Pogledajte ponudu za brendove",
  alt:"Ribolovni štap na Jadranu kod Bara"
 }
};
export default async function EquipmentLab({searchParams}:{searchParams?:Promise<{lang?:string|string[]}>}) {
 const locale=resolveLocale((await searchParams)?.lang);
 const cg=locale==="cg", t=copy[locale];
 const email="partnership@fishwithlocals.me";
 return <>
 <a className="skip-link" href="#main-content">{cg?"Preskoči na sadržaj":"Skip to content"}</a>
 <SiteHeader locale={locale} languageBasePath="/equipment-lab"/>
 <main id="main-content" lang={locales[locale].htmlLang}>
  <section className="page-shell grid gap-10 py-12 lg:grid-cols-2 lg:items-center lg:py-20">
   <div><p className="eyebrow">FishWithLocals · Adriatic field notes</p><h1 className="section-title mt-4">{t.title}</h1><p className="mt-5 text-2xl font-semibold">{t.tagline}</p><p className="mt-5 text-lg leading-8 text-ink/75">{t.intro}</p><a href={"mailto:"+email+"?subject="+encodeURIComponent("FWL Equipment Lab – pilot collaboration")} className="button-primary focus-ring mt-7">{t.cta} →</a></div>
   <PhotoPlaceholder className="aspect-[4/3]" image={{src:"/images/home/experience-bar-stap-penudlanje.jpg",alt:t.alt}} label={t.alt} tone="sea" priority sizes="(min-width:1024px) 48vw, 100vw"/>
  </section>
  <section className="bg-wash py-12 md:py-20"><div className="page-shell"><h2 className="section-title">{cg?"Oblasti testiranja":"Testing areas"}</h2><div className="mt-8 grid gap-4 sm:grid-cols-2">{t.categories.map(([name,desc])=><article className="border border-ink/15 bg-canvas p-6" key={name}><h3 className="text-xl font-semibold">{name}</h3><p className="mt-3 leading-7 text-ink/75">{desc}</p></article>)}</div></div></section>
  <section className="page-shell py-12 md:py-20"><h2 className="section-title">{t.method}</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{t.steps.map(([name,desc],i)=><article className="border-t border-ink/20 pt-4" key={name}><p className="eyebrow">0{i+1}</p><h3 className="mt-3 text-xl font-semibold">{name}</h3><p className="mt-3 leading-7 text-ink/75">{desc}</p></article>)}</div><p className="mt-8 max-w-3xl border border-ink/15 bg-sand p-5 text-sm leading-7">{t.note}</p><Link href={cg?"/partnerships?lang=cg":"/partnerships"} className="text-link focus-ring mt-6 inline-flex">{t.back} →</Link></section>
 </main><SiteFooter locale={locale}/>
 </>;
}
