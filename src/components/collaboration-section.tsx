import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { collaborationCopy } from "@/content/collaboration";
import type { Locale } from "@/content/i18n";

export function CollaborationSection({ locale }: { locale: Locale }) {
  const copy = collaborationCopy[locale];
  return (
    <section id="collaboration" aria-labelledby="collaboration-heading" className="scroll-mt-32 bg-sand py-10 md:scroll-mt-28 md:py-14">
      <div className="page-shell">
        <p className="eyebrow text-ink/70">{copy.nav}</p>
        <h2 id="collaboration-heading" className="mt-3 max-w-3xl font-sans text-2xl font-bold tracking-tight text-ink sm:text-3xl">{copy.title}</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {copy.items.map((item) => (
            <li key={item.href} className="h-full">
              <Link href={item.href} className="focus-ring flex h-full min-h-20 items-center justify-between gap-4 rounded border border-ink/20 bg-canvas px-5 py-4 text-ink transition-colors hover:border-ink/60 hover:bg-wash">
                <span className="min-w-0">
                  <span className="block text-base font-semibold">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-ink/75">{item.description}</span>
                </span>
                <ArrowIcon className="size-5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
