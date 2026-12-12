import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/cards";
import { Button } from "@/components/ui";
import { getDict, getLocale, isLocale, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

// Detail pages are built ahead of time for every known slug; unknown ones 404.
export const instant = false;

export function generateStaticParams() {
  const slugs = getDict("en").cases.items.map((c) => c.slug);
  return locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const c = getDict(lang).cases.items.find((x) => x.slug === slug);
  return c ? pageMeta(lang, `/case-studies/${slug}`, c.title, c.summary) : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { d, l } = await getLocale(params);
  const c = d.cases.items.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <PageHero eyebrow={`${d.cases.label} · ${c.client}`} title={c.title}><p>{c.summary}</p></PageHero>
      <section className="mx-auto max-w-3xl px-6 py-24">
        <div className="mb-10 flex aspect-video items-center justify-center bg-ink text-5xl text-accent">▶</div>
        <div className="space-y-6 text-lg text-neutral-700">
          {c.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="mt-12"><Button href={l("/contact")} variant="light" swap>{d.common.startProject}</Button></div>
      </section>
    </>
  );
}
