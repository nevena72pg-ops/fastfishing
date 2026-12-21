import Link from "next/link";
import type { Captain, Destination, Story } from "@/content/home";
import { localise, type Locale } from "@/content/i18n";
import { ArrowIcon, VerifiedIcon } from "@/components/icons";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { CaptainDecemberCalendar } from "@/components/captain-december-calendar";
import { CAPTAIN_PUBLICATION_PAUSED } from "@/lib/captain-publication";

type CaptainCardProps = {
  actionLabel: string;
  captain: Captain;
  locale: Locale;
  verifiedLabel: string;
};

export function CaptainCard({ captain, locale, verifiedLabel }: CaptainCardProps) {
  const name = localise(captain.name, locale);
  const isFuturePlaceholder = name === "Captain #3" || name === "Kapetan #3";
  const inquiryLabel = locale === "cg" ? "Pošalji upit kapetanu" : "Send an inquiry to the captain";
  const inquiryHref = `/inquiry?captain=${encodeURIComponent(name)}${locale === "cg" ? "&lang=cg" : ""}`;

  if (isFuturePlaceholder) {
    return null;
  }

  if (!captain.image || !captain.introduction) {
    return (
      <article className="group border-t border-ink/18 pt-4">
        <div className="flex aspect-[4/5] min-h-80 items-center justify-center border border-ink/12 bg-wash/45 px-8 text-center">
          <h3 className="max-w-[13ch] font-serif text-4xl leading-tight tracking-tight text-ink/78">{name}</h3>
        </div>
        <div className="pt-5">
          {!CAPTAIN_PUBLICATION_PAUSED && <Link className="text-link focus-ring inline-flex items-center gap-2" href={inquiryHref}>
            {inquiryLabel} <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>}
        </div>
      </article>
    );
  }

  return (
    <article className="group border-t border-ink/18 pt-4">
      <PhotoPlaceholder
        className="aspect-[4/5] min-h-80"
        image={{
          alt: localise(captain.image.alt, locale),
          objectPosition: captain.image.objectPosition,
          src: captain.image.src,
        }}
        label={localise(captain.imageLabel, locale)}
        sizes="(min-width: 768px) 45vw, 100vw"
        tone={captain.tone}
      />
      <div className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            {captain.location ? <p className="eyebrow">{localise(captain.location, locale)}</p> : null}
            <h3 className="mt-2 font-serif text-3xl tracking-tight text-ink">{captain.slug ? <Link className="focus-ring hover:underline" href={"/captains/" + captain.slug + (locale === "cg" ? "?lang=cg" : "")}>{name}</Link> : name}</h3>
          </div>
          {!CAPTAIN_PUBLICATION_PAUSED && <span className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap text-[0.68rem] uppercase tracking-[0.12em] text-ink/60">
            <VerifiedIcon className="size-4" /> {verifiedLabel}
          </span>}
        </div>
        <p className="mt-4 text-[0.97rem] leading-7 text-ink/76">{localise(captain.introduction, locale)}</p>
        {captain.languages ? <p className="mt-4 text-xs tracking-wide text-ink/55">{localise(captain.languages, locale)}</p> : null}
        {!CAPTAIN_PUBLICATION_PAUSED && <Link className="text-link focus-ring mt-6 inline-flex items-center gap-2" href={inquiryHref}>
          {inquiryLabel} <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>}
        {captain.slug && <Link className="text-link focus-ring mt-3 block" href={"/captains/" + captain.slug + (locale === "cg" ? "?lang=cg" : "")}>{locale === "cg" ? "Pogledaj profil kapetana" : "View captain profile"} →</Link>}
        {!CAPTAIN_PUBLICATION_PAUSED && <CaptainDecemberCalendar captain={name} locale={locale} />}
      </div>
    </article>
  );
}

type StoryCardProps = {
  actionLabel: string;
  featured?: boolean;
  locale: Locale;
  story: Story;
};

export function StoryCard({ story, featured = false, locale }: StoryCardProps) {
  return (
    <article className={featured ? "group md:grid md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-8" : "group"}>
      <PhotoPlaceholder
        className={featured ? "aspect-[16/11] min-h-72" : "aspect-[4/3] min-h-56"}
        image={{
          alt: localise(story.image.alt, locale),
          objectPosition: story.image.objectPosition,
          src: story.image.src,
        }}
        label={localise(story.imageLabel, locale)}
        sizes={featured ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
        tone={story.tone}
      />
      <div className={featured ? "pt-5 md:pb-2 md:pt-0" : "pt-5"}>
        <h3 className={featured ? "font-serif text-4xl leading-tight tracking-tight md:text-5xl" : "font-serif text-3xl leading-tight tracking-tight"}>{localise(story.title, locale)}</h3>
        <p className="mt-4 max-w-xl leading-7 text-ink/72">{localise(story.excerpt, locale)}</p>
      </div>
    </article>
  );
}

type DestinationCardProps = {
  destination: Destination;
  locale: Locale;
  fishingHeading: string;
  catchHeading: string;
  guideLabel: string;
  pilotLabel: string;
};

export function DestinationCard({ destination, locale, fishingHeading, catchHeading, guideLabel, pilotLabel }: DestinationCardProps) {
  const name = localise(destination.name, locale);
  const inBay = destination.slug === "kotor" || destination.slug === "tivat";
  const sandy = destination.slug === "ulcinj";

  return (
    <article className="flex h-full flex-col border-t border-ink/20 pt-3">
      {destination.image ? (
        <PhotoPlaceholder
          className="aspect-[16/10] min-h-44 sm:min-h-52"
          image={{
            alt: localise(destination.image.alt, locale),
            objectPosition: destination.image.objectPosition,
            src: destination.image.src,
          }}
          label={localise(destination.imageLabel, locale)}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
          tone={destination.tone}
        />
      ) : (
        <div
          className={`relative isolate aspect-[16/10] min-h-44 overflow-hidden border border-ink/10 bg-gradient-to-b ${sandy ? "from-[#f5e0be] via-[#c1d3ca] to-[#72a6a6]" : inBay ? "from-[#ccdcd5] via-[#a9c4bc] to-[#53888e]" : "from-[#f1d6bb] via-[#aec9c5] to-[#538b91]"}`}
          role="img"
          aria-label={localise(destination.imageLabel, locale)}
        >
          <div aria-hidden="true" className="absolute right-[15%] top-[14%] h-[22%] aspect-square rounded-full bg-[#f5e2b8]/85" />
          <div
            aria-hidden="true"
            className={`absolute bottom-[31%] left-0 h-[37%] w-full ${inBay ? "bg-[#6b8c87]" : sandy ? "bg-[#b0ae99]" : "bg-[#829b94]"}`}
            style={{ clipPath: inBay ? "polygon(0 28%, 23% 0, 52% 72%, 79% 5%, 100% 60%, 100% 100%, 0 100%)" : sandy ? "polygon(0 85%, 38% 68%, 62% 90%, 100% 55%, 100% 100%, 0 100%)" : "polygon(0 82%, 22% 25%, 46% 70%, 65% 10%, 100% 84%, 100% 100%, 0 100%)" }}
          />
          <div aria-hidden="true" className="absolute bottom-0 left-0 h-[33%] w-full bg-[#267681]/80" />
          <div aria-hidden="true" className="absolute bottom-[14%] left-[-4%] h-[12%] w-[110%] rounded-[50%] border-t-2 border-[#f3efe6]/70" />
          <span className="absolute bottom-4 left-5 font-sans text-[clamp(1.65rem,3vw,2.65rem)] font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">{name}</span>
        </div>
      )}
      {destination.imageCredit ? (
        <p className="mt-2 text-[0.7rem] leading-5 text-ink/55">
          {locale === "cg" ? "Fotografija" : "Photo"}:{" "}
          <a
            className="focus-ring underline decoration-ink/20 underline-offset-2 hover:text-rust"
            href={destination.imageCredit.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {destination.imageCredit.author}
          </a>{" "}
          ·{" "}
          <a
            className="focus-ring underline decoration-ink/20 underline-offset-2 hover:text-rust"
            href={destination.imageCredit.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {destination.imageCredit.license}
          </a>
          {" · "}{locale === "cg" ? "kadriran prikaz" : "cropped display"}
        </p>
      ) : null}
      {destination.fwlOwned && destination.image ? (
        <p className="mt-2 text-[0.7rem] leading-5 text-ink/55">
          {locale === "cg" ? "Fotografija: FishWithLocals" : "Photo: FishWithLocals"}
          {" · "}
          <a
            className="focus-ring underline decoration-ink/20 underline-offset-2 hover:text-rust"
            href={destination.image.src}
            download={destination.image.src.startsWith("/") ? `FishWithLocals-${destination.slug}.webp` : undefined}
            target={destination.image.src.startsWith("https://") ? "_blank" : undefined}
            rel={destination.image.src.startsWith("https://") ? "noopener noreferrer" : undefined}
          >
            {locale === "cg" ? (destination.image.src.startsWith("https://") ? "Otvori fotografiju za preuzimanje" : "Preuzmi fotografiju") : (destination.image.src.startsWith("https://") ? "Open photo to download" : "Download photo")}
          </a>
          {" · "}
          {locale === "cg"
            ? "pri korišćenju navesti izvor: FishWithLocals / fishwithlocals.me"
            : "credit required: FishWithLocals / fishwithlocals.me"}
        </p>
      ) : null}
      <div className="flex grow flex-col pt-5">
        <p className="eyebrow text-rust">{destination.pilot ? pilotLabel : guideLabel}</p>
        <h3 className="mt-2 font-sans text-[2rem] font-bold tracking-tight text-ink">{name}</h3>
        <p className="mt-3 text-[0.95rem] leading-7 text-ink/72">{localise(destination.description, locale)}</p>
        <div className="mt-6 border-t border-ink/15 pt-5">
          <p className="eyebrow text-moss">{fishingHeading}</p>
          <p className="mt-3 text-sm font-semibold leading-6 text-ink">{localise(destination.fishingFocus, locale)}</p>
          <p className="mt-2 text-sm leading-6 text-ink/68">{localise(destination.fishingNote, locale)}</p>
          <div className="mt-5">
            <p className="text-xs font-semibold tracking-wide text-ink/70">{catchHeading}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={catchHeading}>
              {destination.possibleCatch.map((fish) => (
                <li key={fish.en} className="rounded-full border border-ink/15 bg-wash/45 px-3 py-1.5 text-xs font-medium leading-5 text-ink/85">
                  <span>{localise(fish, locale)}</span>
                  <span className="ml-2 whitespace-nowrap text-ink/55">≈ {fish.commonLengthCm} cm</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
