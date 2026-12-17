import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/content/guides";
import { GuideArticle } from "@/components/guide-article";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { robots: { index: false, follow: false } };
  return {
    title: guide.seoTitle,
    description: guide.description,
    robots: process.env.VERCEL_ENV === "production" && process.env.FWL_GUIDES_PUBLISHED === "true" ? { index: true, follow: true } : { index: false, follow: false },
    alternates: { canonical: `https://fishwithlocals.me/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.seoTitle,
      description: guide.description,
    },
  };
}

export default async function FishingGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const other = guides.find((item) => item.slug !== guide.slug);
  if (!other) notFound();
  return <GuideArticle guide={guide} other={other} />;
}
