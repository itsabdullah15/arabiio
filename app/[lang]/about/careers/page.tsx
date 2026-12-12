import type { Metadata } from "next";
import { ComingSoon, PageHero } from "@/components/cards";
import { showCareers } from "@/lib/flags";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about/careers", d.careers.title, d.careers.intro, !showCareers);
}

export default async function CareersPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await getLocale(params);
  const c = d.careers;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title}><p>{c.intro}</p></PageHero>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <ComingSoon what={d.nav.careers} label={d.common.comingSoon} />
      </section>
    </>
  );
}
