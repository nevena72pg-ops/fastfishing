import Link from "next/link";
import Image from "next/image";
import { homeCopy } from "@/content/home";
import type { Locale } from "@/content/i18n";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = homeCopy[locale].footer;
  const publicLinks = copy.links
    .filter(([, href]) => !href.startsWith("/docs/") && !href.startsWith("mailto:"))
    .map(([label, href]) => {
      if (!href.startsWith("#")) {
        return [label, href] as const;
      }

      return [label, locale === "cg" ? `/?lang=cg${href}` : `/${href}`] as const;
    });

  return (
    <footer className="border-t border-canvas/15 bg-ink text-canvas">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end md:py-16">
        <div>
          <Link
            className="focus-ring inline-flex items-center gap-2"
            href={locale === "cg" ? "/?lang=cg" : "/"}
            aria-label="FishWithLocals — home"
          >
            <span className="inline-flex items-center justify-center rounded-full bg-canvas p-1">
              <Image
                src="https://static.metricool.com/planner/202612/8595706-file-8269203604740792034.png"
                alt=""
                aria-hidden="true"
                width={56}
                height={56}
                unoptimized
                className="h-12 w-12 shrink-0 object-contain"
              />
            </span>
            <span className="whitespace-nowrap font-sans text-xl font-bold tracking-tight sm:text-2xl">
              <span className="text-canvas">Fish</span><span className="text-[#42c4cb]">With</span><span className="text-[#e69a70]">Locals</span>
            </span>
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-canvas/65">{copy.description}</p>
        </div>
        <nav aria-label={copy.navLabel}>
          <ul className="grid gap-3 text-sm text-canvas/78 sm:grid-cols-2 sm:gap-x-8 md:text-right">
            <li><Link className="footer-link focus-ring" href={locale === "cg" ? "/partnerships?lang=cg" : "/partnerships"}>{locale === "cg" ? "Partnerstva" : "Partnerships"}</Link></li>
            <li><Link className="footer-link focus-ring" href={locale === "cg" ? "/plan?lang=cg" : "/plan"}>{locale === "cg" ? "Planiraj dan" : "Plan your day"}</Link></li>
            <li><Link className="footer-link focus-ring" href={locale === "cg" ? "/partneri" : "/partneri?lang=en"}>{locale === "cg" ? "Za poslovne partnere" : "For local businesses"}</Link></li>
            <li><Link className="footer-link focus-ring" href={locale === "cg" ? "/za-kapetane" : "/za-kapetane?lang=en"}>{locale === "cg" ? "Za kapetane" : "For captains"}</Link></li>
            {publicLinks.map(([label, href]) => (
              <li key={href}><Link className="footer-link focus-ring" href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
