import type { Metadata } from "next";
import { CaseCard, PageHero } from "@/components/cards";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/case-studies", d.cases.title, d.cases.intro);
}

export default async function CaseStudiesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d, l } = await getLocale(params);
  return (
    <>
      <PageHero eyebrow={d.cases.eyebrow} title={d.cases.title}><p>{d.cases.intro}</p></PageHero>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:grid-cols-2 lg:grid-cols-3">
        {d.cases.items.map((c) => (
          <CaseCard key={c.slug} href={l(`/case-studies/${c.slug}`)} title={c.title} client={c.client} summary={c.summary} />
        ))}
      </section>
    </>
  );
}
