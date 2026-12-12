import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/cards";
import { Button } from "@/components/ui";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about", d.nav.whoWeAre, d.home.whoP1 + " " + d.home.whoP2);
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d, l } = await getLocale(params);
  return (
    <>
      <PageHero eyebrow={d.about.eyebrow} title={d.about.title} />
      <section className="mx-auto max-w-4xl px-6 py-24">
        <div className="space-y-6 text-lg text-neutral-700">
          <p>{d.home.whoP1}</p>
          <p>{d.home.whoP2}</p>
        </div>
        <p className="mt-10 text-xl font-medium">{d.home.closingLine}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button href={l("/contact")} variant="light" swap>{d.common.contactUs}</Button>
          <Link href={l("/about/team")} className="border-2 border-ink px-9 py-3.5 text-sm font-bold uppercase tracking-wide hover:bg-ink hover:text-white">{d.about.meetTeam}</Link>
        </div>
      </section>
    </>
  );
}
