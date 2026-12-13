import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { locales, type Locale } from "@/content/i18n";

type Kind = "partner" | "captain";
type Props = { searchParams?: Promise<{ lang?: string | string[] }> };
type Text = { title:string; description:string; eyebrow:string; heading:string; intro:string; priceLabel:string; priceNote:string; benefits:string[][]; steps:string[]; contact:string; subject:string; body:string; alt:string };
const content: Record<Kind,Record<Locale,Text>> = {
 partner: {
  cg: { title:"Founding Partners 2027 – poslovni partneri", description:"Predstavite svoj lokalni biznis gostima FishWithLocals. Godišnji partnerski profil za 69 €.", eyebrow:"Founding Partners 2027 · Poslovni partneri", heading:"Budite dio njihovog odmora.", intro:"Predstavite svoj restoran, vinariju, smještaj ili lokalno iskustvo gostima koji planiraju boravak na crnogorskom primorju.",priceLabel:"Godišnje · partnerski profil",priceNote:"Povlašćena cijena od 69 € godišnje tokom prve dvije godine.",benefits:[["Dvojezični profil","Predstavljanje na crnogorskom i engleskom jeziku."],["Direktan kontakt","Gosti se obraćaju direktno vama; FWL ne naplaćuje proviziju na vaše usluge."],["Mapa i QR kod","Predviđeno predstavljanje lokacije i QR kod za dijeljenje profila."],["Founding Partner","Oznaka prvog partnera i periodično predstavljanje u FWL sadržajima."]],steps:["Pošaljite naziv poslovanja, lokaciju i kontakt.","Pripremamo nacrt dvojezičnog profila.","Vi pregledate sadržaj i dogovaramo uslove prije objave."],contact:"Postanite naš partner",subject:"FWL – Founding Partners 2027",body:"Poštovani, zainteresovani smo za Founding Partners 2027.\n\nNaziv poslovanja:\nLokacija:\nVrsta usluge:\nKontakt:\n",alt:"Pogled na more kod Bara, FishWithLocals"},
  en: {title:"Founding Partners 2027 – local businesses",description:"Introduce your local business to FishWithLocals visitors. Annual partner profile for €69.",eyebrow:"Founding Partners 2027 · Local businesses",heading:"Be part of their holiday.",intro:"Introduce your restaurant, winery, accommodation or local experience to guests planning a stay on the Montenegrin coast.",priceLabel:"Per year · partner profile",priceNote:"Founding rate of €69 per year for the first two years.",benefits:[["Bilingual profile","Introduce your business in Montenegrin and English."],["Direct contact","Guests contact you directly; FWL does not charge commission on your services."],["Map and QR code","Planned location listing and a QR code for sharing your profile."],["Founding Partner","Founding Partner recognition and periodic editorial features."]],steps:["Send your business name, location and contact details.","We prepare a bilingual profile draft.","You review the content and we agree terms before publication."],contact:"Become our partner",subject:"FWL – Founding Partners 2027",body:"Hello, we are interested in Founding Partners 2027.\n\nBusiness name:\nLocation:\nType of service:\nContact:\n",alt:"A view of the sea near Bar, FishWithLocals"}
 },
 captain:{
  cg:{title:"Kapetani 2027 – FishWithLocals",description:"Vaš brod. Vaši gosti. Vaša pravila. Kapetanski profil za 99 € godišnje, bez provizije.",eyebrow:"Za kapetane · Sezona 2027",heading:"Vaš brod. Vaši gosti. Vaša pravila.",intro:"Predstavite ribolovna iskustva gostima iz inostranstva dok još biraju šta će raditi na primorju.",priceLabel:"Godišnje · kapetanski profil",priceNote:"Direktan kontakt. Bez provizije.",benefits:[["Dvojezični profil","Predstavite sebe, brod i izlazak na more na crnogorskom i engleskom."],["Direktan kontakt","Turisti se javljaju vama za uslove i termin."],["Bez provizije","FishWithLocals ne uzima dio uplate i ne naplaćuje izlet gostu."],["Cijene i termini su vaši","Vi odlučujete kada izlazite, šta nudite i koliko naplaćujete."]],steps:["Pošaljite ime, mjesto polaska i osnovne podatke o izlasku.","Pripremamo dvojezični nacrt profila.","Vi pregledate i odobravate sadržaj."],contact:"Zatražite svoj profil",subject:"FWL – Kapetani 2027",body:"Poštovani, zainteresovan sam za kapetanski profil.\n\nIme:\nMjesto polaska:\nVrsta izlaska:\nKontakt:\n",alt:"Ribolov kod Bara, FishWithLocals"},
  en:{title:"Captains 2027 – FishWithLocals",description:"Your boat. Your guests. Your rules. A captain profile for €99 per year, no commission.",eyebrow:"For captains · 2027 season",heading:"Your boat. Your guests. Your rules.",intro:"Introduce your fishing experiences to international visitors while they are still deciding what to do on the coast.",priceLabel:"Per year · captain profile",priceNote:"Direct contact. No commission.",benefits:[["Bilingual profile","Introduce yourself, your boat and your trips in Montenegrin and English."],["Direct contact","Guests contact you directly about terms and dates."],["No commission","FishWithLocals does not take a share of your payment or charge the guest for the trip."],["Your prices and dates","You decide when you go out, what you offer and how much you charge."]],steps:["Send your name, departure location and basic trip details.","We prepare a bilingual profile draft.","You review and approve the content."],contact:"Request your profile",subject:"FWL – Captains 2027",body:"Hello, I am interested in a captain profile.\n\nName:\nDeparture location:\nType of trip:\nContact:\n",alt:"Fishing near Bar, FishWithLocals"}
 }
};
function lang(value?:string|string[]):Locale {return (Array.isArray(value)?value[0]:value)==="en"?"en":"cg";}
function path(kind:Kind){return kind==="partner"?"/partneri":"/za-kapetane";}
export async function offerMetadata(kind:Kind, searchParams:Props["searchParams"]):Promise<Metadata>{
 const locale=lang((await searchParams)?.lang),t=content[kind][locale],url="https://fishwithlocals.me"+path(kind);
 return {title:t.title+" | FishWithLocals",description:t.description,alternates:{canonical:url+(locale==="en"?"?lang=en":""),languages:{"cnr-Latn-ME":url,en:url+"?lang=en","x-default":url}},openGraph:{title:t.title,description:t.description,url:url+(locale==="en"?"?lang=en":"")}};
}
export async function FlyerLanding({kind,searchParams}:Props & {kind:Kind}){
 const locale=lang((await searchParams)?.lang), cg=locale==="cg", t=content[kind][locale], url=path(kind);
 const email="partnership@fishwithlocals.me";
 const mail="mailto:"+email+"?subject="+encodeURIComponent(t.subject)+"&body="+encodeURIComponent(t.body);
 return <div lang={locales[locale].htmlLang}>
 <a className="skip-link" href="#main-content">{cg?"Preskoči na sadržaj":"Skip to content"}</a>
 <header className="border-b border-ink/15"><div className="page-shell flex flex-wrap items-center justify-between gap-4 py-5">
 <Link className="focus-ring font-sans text-xl font-bold tracking-tight" href={cg?"/?lang=cg":"/"} aria-label="FishWithLocals"><span>Fish</span><span className="text-[#007681]">With</span><span className="text-rust">Locals</span></Link>
 <nav aria-label={cg?"Jezik":"Language"} className="language-switcher flex"><Link className="language-option focus-ring" aria-current={cg?"page":undefined} href={url} hrefLang="cnr-Latn-ME">CG</Link><Link className="language-option focus-ring" aria-current={!cg?"page":undefined} href={url+"?lang=en"} hrefLang="en">EN</Link></nav>
 </div></header>
 <main id="main-content">
 <section className="page-shell grid gap-8 py-12 md:py-20 lg:grid-cols-2 lg:items-center">
 <div><p className="eyebrow text-rust">{t.eyebrow}</p><h1 className="section-title mt-5">{t.heading}</h1><p className="mt-5 max-w-xl text-lg leading-8 text-ink/75">{t.intro}</p>
 <div className="mt-7 border border-ink/15 bg-wash p-5"><p className="text-5xl font-bold tracking-tight">{kind==="partner"?"69 €":"99 €"}</p><p className="mt-2 font-semibold">{t.priceLabel}</p><p className="mt-2 text-sm leading-6">{t.priceNote}</p></div>
 <a className="button-primary focus-ring mt-6 w-full sm:w-auto" href={mail}>{t.contact} →</a></div>
 <PhotoPlaceholder className="aspect-[4/3]" image={{src:kind==="captain"?"/images/home/experience-bar-stap-penudlanje.jpg":"/images/home/story-maljevik-bar.jpg",alt:t.alt}} label={t.alt} tone="sea" priority sizes="(min-width:1024px) 48vw, 100vw"/>
 </section>
 <section className="bg-wash py-12 md:py-16"><div className="page-shell"><h2 className="text-3xl font-semibold tracking-tight">{cg?"Šta dobijate":"What you get"}</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{t.benefits.map(([name,desc],i)=><article className="border border-ink/15 bg-canvas p-5" key={name}><p className="eyebrow text-rust">0{i+1}</p><h3 className="mt-2 text-xl font-semibold">{name}</h3><p className="mt-2 leading-7 text-ink/75">{desc}</p></article>)}</div></div></section>
 <section className="page-shell py-12 md:py-16"><h2 className="text-3xl font-semibold tracking-tight">{cg?"Kako počinjemo":"How to get started"}</h2><ol className="mt-5 max-w-xl list-decimal space-y-3 pl-6 leading-7">{t.steps.map(step=><li key={step}>{step}</li>)}</ol>
 <p className="mt-5 max-w-xl text-sm leading-6 text-ink/75">{cg?"Slanje upita ne predstavlja narudžbu niti obavezu plaćanja. Uslove saradnje dogovaramo prije aktiviranja profila.":"Sending an inquiry is not an order or payment commitment. We agree the terms before activating your profile."}</p>
 <a className="button-primary focus-ring mt-6 w-full sm:w-auto" href={mail}>{t.contact} →</a><p className="mt-4 break-all text-sm"><a className="text-link focus-ring" href={"mailto:"+email}>{email}</a></p></section>
 </main><SiteFooter locale={locale}/>
 </div>;
}
