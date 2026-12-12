import type { Metadata } from "next";
import { PageHero } from "@/components/cards";
import ServiceStack from "@/components/ServiceStack";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/services", d.nav.services, d.meta.description);
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d, l } = await getLocale(params);
  return (
    <>
      <PageHero eyebrow={d.services.eyebrow} title={d.services.title} />
      <ServiceStack
        groups={d.services.groups.map((g) => ({
          title: g.title,
          blurb: g.blurb,
          items: g.items.map((it) => ({ href: l(`/services/${it.slug}`), title: it.title })),
        }))}
      />
    </>
  );
}
