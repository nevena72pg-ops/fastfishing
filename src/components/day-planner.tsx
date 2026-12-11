"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/content/i18n";

type City = { id: string; name: string; description: string; pilot: boolean };
type Activity = "sea" | "food" | "walk" | "stay" | "wine" | "family" | "shore";
type Stop = { cityId: string; activity: Activity };
const centers: Record<string, [number, number]> = {
  bar: [42.098, 19.094], budva: [42.288, 18.840], ulcinj: [41.929, 19.224],
  petrovac: [42.208, 18.942], kotor: [42.425, 18.771], tivat: [42.431, 18.697],
};
const activities: Activity[] = ["sea", "food", "walk", "stay", "wine", "family", "shore"];
const labels = {
  en: { sea: "A day at sea", food: "Local food and wine", walk: "Explore the town", stay: "Find accommodation", wine: "Visit a winery", family: "Family nature discovery", shore: "Coastal nature walk" },
  cg: { sea: "Dan na moru", food: "Lokalna hrana i vino", walk: "Upoznaj grad", stay: "Pronađi smještaj", wine: "Posjeti vinariju", family: "Porodično istraživanje prirode", shore: "Šetnja obalom" },
};
const themes: { id: string; title: Record<Locale,string>; description: Record<Locale,string>; steps: Activity[] }[] = [
  { id: "fisher", title: {en:"The Fisherman’s Day",cg:"Ribarski dan"}, description:{en:"Fishing, local food and a stroll through town.",cg:"Ribolov, lokalni ručak i šetnja gradom."}, steps:["sea","food","walk"] },
  { id: "wine", title:{en:"Sea & Wine",cg:"More i vino"},description:{en:"A morning by the sea, a meal and a winery visit.",cg:"Jutro uz more, ručak i posjeta vinariji."},steps:["shore","food","wine"] },
  { id:"family",title:{en:"Family Adventure",cg:"Porodična avantura"},description:{en:"Discover coastal nature, enjoy a meal and explore the town.",cg:"Upoznavanje prirode obale, ručak i obilazak grada."},steps:["family","food","walk"] },
  { id:"beyond",title:{en:"Beyond Summer",cg:"Izvan ljeta"},description:{en:"Slow coastal walks, local flavours and a comfortable stay.",cg:"Lagane šetnje obalom, lokalni ukusi i prijatan smještaj."},steps:["shore","food","stay"] },
];

export function DayPlanner({ cities, locale }: { cities: City[]; locale: Locale }) {
  const cg = locale === "cg";
  const [cityId, setCityId] = useState(cities[0]?.id ?? "");
  const [mapEnabled, setMapEnabled] = useState(false);
  const [stops, setStops] = useState<Stop[]>([]);
  const [copyStatus, setCopyStatus] = useState("");
  const city = cities.find(c => c.id === cityId);
  const center = centers[cityId];
  const mapUrl = center ? "https://www.openstreetmap.org/export/embed.html?bbox=" + [center[1]-0.11,center[0]-0.07,center[1]+0.11,center[0]+0.07].join("%2C") + "&layer=mapnik&marker=" + center.join("%2C") : "";
  const fullMap = center ? "https://www.openstreetmap.org/?mlat=" + center[0] + "&mlon=" + center[1] + "#map=12/" + center.join("/") : "";
  const planText = stops.map((s,i) => (i+1) + ". " + (cities.find(c => c.id === s.cityId)?.name ?? s.cityId) + " — " + labels[locale][s.activity]).join("\n");
  function add(activity: Activity) {
    if (!city) return;
    setCopyStatus("");
    setStops(previous => previous.some(s => s.cityId === city.id && s.activity === activity) ? previous : [...previous, { cityId: city.id, activity }]);
  }
  function move(index: number, delta: number) {
    setCopyStatus("");
    setStops(previous => {
      const target = index + delta;
      if (target < 0 || target >= previous.length) return previous;
      const next = [...previous];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }
  async function copyPlan() {
    try {
      await navigator.clipboard.writeText((cg ? "Moj dan uz FishWithLocals" : "My day with FishWithLocals") + "\n" + planText + "\nhttps://fishwithlocals.me/plan" + (cg ? "?lang=cg" : ""));
      setCopyStatus(cg ? "Plan je kopiran." : "Plan copied.");
    } catch {
      setCopyStatus(cg ? "Kopiranje nije dostupno. Označi i kopiraj tekst plana ispod." : "Clipboard unavailable. Select and copy the plan below.");
    }
  }
  return <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
    <section aria-label={cg ? "Destinacije i iskustva" : "Destinations and experiences"}>
      <h2 className="text-2xl font-semibold">{cg ? "1. Izaberi destinaciju" : "1. Choose a destination"}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {cities.map(c => <button key={c.id} type="button" aria-pressed={c.id === cityId} onClick={() => {setCityId(c.id);setCopyStatus("");}} className={"focus-ring rounded-full border px-4 py-2 text-sm font-semibold " + (c.id === cityId ? "bg-ink text-canvas border-ink" : "border-ink/25 text-ink hover:bg-wash")}>{c.name}</button>)}
      </div>
      {city && <div className="mt-6 border border-ink/15 bg-wash p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-2xl font-semibold">{city.name}</h3>
          <span className="eyebrow">{city.pilot ? (cg ? "Pilot područje" : "Pilot area") : (cg ? "Vodič kroz obalu" : "Coastal guide")}</span>
        </div>
        <p className="mt-3 leading-7 text-ink/75">{city.description}</p>
        {center && <div className="mt-5">
          {mapEnabled ? <iframe title={(cg ? "Mapa: " : "Map: ") + city.name} src={mapUrl} className="h-80 w-full border-0" loading="lazy" referrerPolicy="no-referrer" /> : <div className="flex min-h-48 flex-col items-center justify-center gap-3 bg-canvas px-5 text-center">
            <p className="text-sm text-ink/70">{cg ? "Mapa se učitava sa OpenStreetMap tek kada to zatražiš." : "The map loads from OpenStreetMap only when you choose to open it."}</p>
            <button type="button" className="button-secondary focus-ring" onClick={() => setMapEnabled(true)}>{cg ? "Prikaži interaktivnu mapu" : "Show interactive map"}</button>
          </div>}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/65">
            <a href={fullMap} target="_blank" rel="noopener noreferrer" className="underline">{cg ? "Otvori veću mapu" : "Open larger map"}</a>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>
          </div>
          <p className="mt-2 text-xs text-ink/65">{cg ? "Oznaka prikazuje približno središte destinacije, ne mjesto polaska kapetana." : "The marker is an approximate town centre, not a captain’s departure point."}</p>
        </div>}
        {city.pilot && <Link href={cg ? "/?lang=cg#captains" : "/#captains"} className="text-link focus-ring mt-5 inline-flex">{cg ? "Upoznaj kapetane" : "Meet the captains"} →</Link>}
      </div>}
      <section className="mt-9" aria-label={cg ? "Tematski planovi" : "Themed day plans"}>
        <h2 className="text-2xl font-semibold">{cg ? "Inspiracija za tvoj dan" : "Find inspiration for your day"}</h2>
        <p className="mt-2 text-sm leading-6 text-ink/70">{cg ? "Dodaj predloženi redosljed aktivnosti za izabranu destinaciju. Ovo su fleksibilne ideje, ne organizovane ture." : "Add a suggested sequence for your selected destination. These are flexible ideas, not organised tours."}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {themes.map(t => <article key={t.id} className="border border-ink/15 bg-wash p-4">
            <h3 className="font-semibold text-lg">{t.title[locale]}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/70">{t.description[locale]}</p>
            <button type="button" disabled={!city || t.steps.every(a => stops.some(s => s.cityId === cityId && s.activity === a))} className="text-link focus-ring mt-3 text-sm disabled:opacity-50" onClick={() => {if (!city) return; setCopyStatus(""); setStops(previous => [...previous, ...t.steps.filter(a => !previous.some(s => s.cityId === city.id && s.activity === a)).map(activity => ({cityId:city.id, activity}))]);}}>{cg ? "Dodaj u moj plan" : "Add to my plan"} +</button>
          </article>)}
        </div>
        <p className="mt-3 text-xs leading-6 text-ink/65">{cg ? "Provjeri da li su aktivnosti dostupne u okolini. Za posjete vinarijama unaprijed dogovori termin i bezbjedan prevoz." : "Check whether activities are available nearby. Arrange winery visits and safe transport in advance."}</p>
      </section>
      <h2 className="mt-9 text-2xl font-semibold">{cg ? "2. Dodaj ideje za dan" : "2. Add ideas for your day"}</h2>
      <p className="mt-2 text-sm leading-6 text-ink/70">{cg ? "Ovo su predlozi aktivnosti, ne potvrđene ponude partnera. Konkretne profile dodajemo nakon dogovora i provjere." : "These are activity ideas, not confirmed partner offers. Specific listings will be added after agreement and verification."}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {activities.map(a => {
          const added = stops.some(s => s.cityId === cityId && s.activity === a);
          return <button key={a} type="button" disabled={!city || added} onClick={() => add(a)} className="focus-ring flex items-center justify-between gap-3 border border-ink/15 bg-canvas p-4 text-left font-medium disabled:opacity-55">
            <span>{labels[locale][a]}</span><span aria-hidden="true">{added ? "✓" : "+"}</span>
          </button>;
        })}
      </div>
    </section>
    <section aria-label={cg ? "Moj plan" : "My plan"} className="border border-ink/15 bg-sand p-6 lg:sticky lg:top-24">
      <h2 className="text-2xl font-semibold">{cg ? "3. Moj plan" : "3. My plan"}</h2>
      <p className="mt-2 text-sm leading-6 text-ink/70">{cg ? "Sastavi redosljed koji ti odgovara. Plan nije rezervacija." : "Arrange your own itinerary. Your plan is not a booking."}</p>
      {!stops.length ? <p className="mt-6 text-sm text-ink/65">{cg ? "Još nema aktivnosti. Dodaj prvu!" : "No activities yet. Add your first one!"}</p> : <>
        <ol className="mt-5 divide-y divide-ink/15">
          {stops.map((s,i) => <li key={s.cityId + s.activity} className="py-4">
            <p className="eyebrow">{i+1}. {cities.find(c => c.id === s.cityId)?.name}</p>
            <p className="mt-1 font-semibold">{labels[locale][s.activity]}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <button type="button" disabled={i===0} className="focus-ring border border-ink/20 px-3 py-1 disabled:opacity-35" onClick={()=>move(i,-1)} aria-label={cg?"Pomjeri gore":"Move up"}>↑</button>
              <button type="button" disabled={i===stops.length-1} className="focus-ring border border-ink/20 px-3 py-1 disabled:opacity-35" onClick={()=>move(i,1)} aria-label={cg?"Pomjeri dolje":"Move down"}>↓</button>
              <button type="button" className="focus-ring underline px-2" onClick={()=>{setStops(prev=>prev.filter((_,j)=>j!==i));setCopyStatus("");}}>{cg?"Ukloni":"Remove"}</button>
            </div>
          </li>)}
        </ol>
        <button type="button" onClick={copyPlan} className="button-primary focus-ring mt-5 w-full">{cg ? "Kopiraj plan" : "Copy my plan"}</button>
        <button type="button" onClick={()=>{setStops([]);setCopyStatus("");}} className="focus-ring mt-3 text-sm underline">{cg ? "Očisti plan" : "Clear plan"}</button>
        <p className="mt-2 text-sm" role="status">{copyStatus}</p>
        <details className="mt-3 text-sm"><summary className="cursor-pointer">{cg?"Prikaži tekst plana":"View plan text"}</summary><pre className="mt-2 whitespace-pre-wrap font-sans">{planText}</pre></details>
      </>}
      <p className="mt-6 text-xs leading-6 text-ink/65">{cg ? "Plan ostaje u ovoj otvorenoj stranici. Prije odlaska provjeri vrijeme, dozvole, radno vrijeme i dostupnost direktno sa pružaocima usluga." : "The plan stays in this open page. Before setting out, check weather, permits, opening hours and availability directly with providers."}</p>
    </section>
  </div>;
}
