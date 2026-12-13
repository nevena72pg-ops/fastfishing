"use client";

import Link from "next/link";
import Image from "next/image";
import type { MouseEvent } from "react";
import { collaborationCopy, collaborationHref } from "@/content/collaboration";
import { homeCopy } from "@/content/home";
import { locales, type Locale } from "@/content/i18n";

type SiteHeaderProps = {
  languageBasePath?: string;
  languageParams?: Record<string, string>;
  locale: Locale;
};

export function SiteHeader({ languageBasePath = "/", languageParams = {}, locale }: SiteHeaderProps) {
  const copy = homeCopy[locale];
  const navItems: readonly (readonly [string, string])[] = locale === "cg"
    ? [
        ["Kapetani", "#captains"],
        ["Priče", "#stories"],
        ["Destinacije", "#destinations"],
        ["Planiraj dan", "/plan"],
        ["More", "#sea"],
        ["Dnevnik mora", "#citizen-science"],
      ]
    : [
        ["Captains", "#captains"],
        ["Stories", "#stories"],
        ["Destinations", "#destinations"],
        ["Plan your day", "/plan"],
        ["The Sea", "#sea"],
        ["Sea Log", "#citizen-science"],
      ];

  const sectionHref = (href: string) => {
    if (href.startsWith("/")) return locale === "cg" ? `${href}?lang=cg` : href;
    return locale === "cg" ? `/?lang=cg${href}` : `/${href}`;
  };

  const languageHref = (language: Locale) => {
    const params = new URLSearchParams(languageParams);

    if (language === "cg") {
      params.set("lang", "cg");
    } else {
      params.delete("lang");
    }

    const query = params.toString();
    return query ? `${languageBasePath}?${query}` : languageBasePath;
  };

  const closeMobileMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    const menu = event.currentTarget.closest("details");
    if (menu) menu.open = false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/95 backdrop-blur-md">
      <div className="page-shell flex min-h-[4.5rem] items-center justify-between gap-3 py-3 xl:gap-4">
        <Link
          className="focus-ring flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2"
          href={copy.logoHref}
          aria-label="FishWithLocals — home"
        >
          <Image
            src="https://static.metricool.com/planner/202612/8595706-file-8269203604740792034.png"
            alt=""
            aria-hidden="true"
            width={56}
            height={56}
            unoptimized
            priority
            className="h-[46px] w-[46px] shrink-0 object-contain sm:h-[54px] sm:w-[54px]"
          />
          <span className="whitespace-nowrap font-sans text-[clamp(0.9rem,4.5vw,1.05rem)] font-bold tracking-tight sm:text-[1.3rem]">
            <span className="text-ink">Fish</span><span className="text-[#007681]">With</span><span className="text-rust">Locals</span>
          </span>
        </Link>

        <nav aria-label={copy.navLabel} className="hidden min-w-0 lg:block">
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 xl:gap-x-5 2xl:gap-x-6 text-sm text-ink/78">
            {navItems.map(([label, href]) => (
              <li key={href}>
                <Link className="nav-link focus-ring whitespace-nowrap" href={sectionHref(href)}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
          <Link className="focus-ring inline-flex min-h-10 items-center whitespace-nowrap rounded border border-ink/40 px-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-wash" href={collaborationHref(locale)}>
            {collaborationCopy[locale].nav}
          </Link>
          <div className="language-switcher flex" aria-label={copy.languageSwitcherLabel}>
          {(Object.keys(locales) as Locale[]).map((language) => (
            <Link
              aria-current={language === locale ? "page" : undefined}
              aria-label={locales[language].languageName}
              className="language-option focus-ring"
              href={languageHref(language)}
              key={language}
              hrefLang={language === "cg" ? "cnr-Latn-ME" : "en"}
            >
              <Image
                src={`/images/flags/${language === "cg" ? "me" : "gb"}.svg`}
                alt=""
                aria-hidden="true"
                width={22}
                height={16}
                unoptimized
                className="h-4 w-[1.4rem] shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(24,49,50,0.18)]"
              />
              <span>{locales[language].label}</span>
            </Link>
          ))}
          </div>
        </div>

        <details className="mobile-nav group relative lg:hidden">
          <summary className="focus-ring inline-flex min-h-11 cursor-pointer list-none items-center gap-2 border border-ink/15 px-3 py-2 text-sm font-semibold text-ink">
            <span className="flex w-4 flex-col gap-1.5 group-open:hidden" aria-hidden="true">
              <span className="h-px w-4 bg-ink" />
              <span className="h-px w-4 bg-ink" />
            </span>
            <span className="hidden text-xl font-normal leading-none group-open:inline" aria-hidden="true">×</span>
            {copy.menu}
          </summary>

          <nav
            aria-label={copy.mobileNavLabel}
            className="fixed inset-x-4 top-[5rem] z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto border border-ink/12 bg-canvas p-5 shadow-[0_22px_70px_rgba(24,42,42,0.18)] sm:left-auto sm:right-6 sm:w-[22rem]"
          >
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {navItems.map(([label, href]) => (
                <li key={href}>
                  <Link
                    className="focus-ring flex min-h-14 items-center justify-between py-3 text-base font-medium text-ink"
                    href={sectionHref(href)}
                    onClick={closeMobileMenu}
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-ink/40">→</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link className="focus-ring my-3 flex min-h-12 items-center justify-between rounded border border-ink/40 px-3 py-3 text-base font-semibold text-ink" href={collaborationHref(locale)} onClick={closeMobileMenu}>
                  <span>{collaborationCopy[locale].nav}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <p className="eyebrow mb-3 text-ink/45">{copy.languageSwitcherLabel}</p>
              <div className="language-switcher inline-flex" aria-label={copy.languageSwitcherLabel}>
                {(Object.keys(locales) as Locale[]).map((language) => (
                  <Link
                    aria-current={language === locale ? "page" : undefined}
                    aria-label={locales[language].languageName}
                    className="language-option focus-ring"
                    href={languageHref(language)}
                    key={language}
                    hrefLang={language === "cg" ? "cnr-Latn-ME" : "en"}
                    onClick={closeMobileMenu}
                  >
                    <Image
                src={`/images/flags/${language === "cg" ? "me" : "gb"}.svg`}
                alt=""
                aria-hidden="true"
                width={22}
                height={16}
                unoptimized
                className="h-4 w-[1.4rem] shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(24,49,50,0.18)]"
              />
              <span>{locales[language].label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
