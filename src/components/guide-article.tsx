import Link from "next/link";
import type { ReactNode } from "react";
import type { Guide } from "@/content/guides";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

function localHref(url: string): string {
  if (url.startsWith("https://fishwithlocals.me/")) {
    const absolute = new URL(url);
    return absolute.pathname + absolute.search + absolute.hash;
  }
  return url;
}

function renderInline(markdown: string): ReactNode[] {
  const tokens = markdown.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*)/g);
  return tokens.map((token, index) => {
    const link = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) {
      const href = localHref(link[2]);
      const external = href.startsWith("https://");
      return <Link key={index} href={href} className="text-link focus-ring underline underline-offset-4" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{link[1]}</Link>;
    }
    if (token.startsWith("**") && token.endsWith("**")) {
      return <strong key={index} className="font-semibold text-ink">{token.slice(2, -2)}</strong>;
    }
    return token;
  });
}

function ArticleBody({ body }: { body: string }) {
  const paragraphs = body.split(/\n\s*\n/).filter(Boolean);
  return <div className="space-y-7">
    {paragraphs.map((paragraph, i) => {
      if (paragraph.startsWith("## ")) {
        return <h2 key={i} className="font-serif text-3xl leading-tight tracking-tight text-ink pt-6">{paragraph.slice(3)}</h2>;
      }
      if (paragraph.startsWith("- ")) {
        return <ul key={i} className="list-disc space-y-3 pl-6 text-base leading-8 text-ink/80">{paragraph.split("\n").map((item, j) =>
          <li key={j}>{renderInline(item.replace(/^- /, ""))}</li>
        )}</ul>;
      }
      return <p key={i} className="text-base leading-8 text-ink/80 sm:text-lg">{renderInline(paragraph)}</p>;
    })}
  </div>;
}

export function GuideArticle({ guide, other }: { guide: Guide; other: Guide }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteHeader locale="en" />
    <main id="main-content" lang="en-GB">
      <div className="page-shell py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-ink/65">
          <Link href="/" className="text-link focus-ring">FishWithLocals</Link>
          <span aria-hidden="true">/</span><span>Fishing guides</span>
        </nav>
        <header className="max-w-4xl pb-10 pt-10 md:pb-14">
          <p className="eyebrow text-rust">Montenegro fishing guides · 2027</p>
          <h1 className="section-title mt-5 break-words">{guide.title}</h1>
          <p className="mt-6 text-sm leading-7 text-ink/65">{guide.byline}</p>
        </header>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <article className="min-w-0">
            <div className="mb-7 border-l-2 border-rust pl-4 text-sm leading-7 text-ink/75">Ready to explore? <Link href="/#captains" className="text-link focus-ring font-semibold underline underline-offset-4">Explore local captains</Link> and ask about dates and guest permits directly.</div>
            <ArticleBody body={guide.body} />
            <section className="mt-16 border-t border-ink/15 pt-10" aria-labelledby="guide-faq-title">
              <h2 id="guide-faq-title" className="font-serif text-3xl tracking-tight">Frequently asked questions</h2>
              <div className="mt-6 divide-y divide-ink/15">
                {guide.faq.map((item) => <div className="py-6" key={item.question}>
                  <h3 className="text-lg font-semibold text-ink">{item.question}</h3>
                  <p className="mt-3 leading-8 text-ink/75">{renderInline(item.answer)}</p>
                </div>)}
              </div>
            </section>
            <section className="mt-12 border-t border-ink/15 pt-10" aria-labelledby="guide-sources-title">
              <h2 id="guide-sources-title" className="font-serif text-2xl">Sources and official guidance</h2>
              <p className="mt-3 text-sm leading-7 text-ink/65">Check current rules and details with the competent authority or provider before your trip.</p>
              <ul className="mt-5 list-disc space-y-2 pl-6 text-sm leading-7 text-ink/75">
                {guide.sources.map((source) => <li key={source.url}><Link href={source.url} target="_blank" rel="noopener noreferrer" className="text-link focus-ring underline underline-offset-4">{source.label}</Link></li>)}
              </ul>
            </section>
          </article>
          <aside aria-label="Next steps" className="min-w-0">
            <div className="border border-ink/15 bg-wash p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-rust">Plan your trip</p>
              <h2 className="mt-4 text-2xl font-semibold">Talk to a local captain</h2>
              <p className="mt-4 text-sm leading-7 text-ink/75">Discuss your dates, group size, fishing interests, guest permits and weather terms with the provider. An inquiry is not a booking.</p>
              <Link href="/#captains" className="button-primary focus-ring mt-6 inline-flex w-full justify-center">Explore local captains →</Link>
              <Link href="/plan" className="text-link focus-ring mt-5 inline-block text-sm">Plan your day</Link>
              <p className="mt-4 text-xs leading-6 text-ink/60">FishWithLocals does not take bookings, deposits or trip payments.</p>
            </div>
          </aside>
        </div>
      </div>
      <section className="bg-sand py-12 md:py-16">
        <div className="page-shell">
          <p className="eyebrow text-rust">Continue reading</p>
          <h2 className="mt-4 font-serif text-3xl tracking-tight">{other.title}</h2>
          <Link className="button-secondary focus-ring mt-6 inline-flex" href={`/guides/${other.slug}`}>Read the related guide →</Link>
          <p className="mt-5 text-sm text-ink/65">Need ideas for a day on shore? <Link href="/plan" className="text-link focus-ring underline">Plan your day</Link>.</p>
        </div>
      </section>
    </main>
    <SiteFooter locale="en" />
  </>;
}
