import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PinnedScene from "@/components/PinnedScene";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { PageHero } from "@/components/cards";
import { Button } from "@/components/ui";
import { getDict, getLocale, isLocale, locales } from "@/lib/i18n";
import { SITE_URL, fullUrl, pageMeta } from "@/lib/seo";

function find(lang: "en" | "ar", slug: string) {
  const d = getDict(lang);
  for (const g of d.services.groups) {
    const item = g.items.find((i) => i.slug === slug);
    if (item) return { d, group: g, item };
  }
  return null;
}

export function generateStaticParams() {
  const slugs = getDict("en").services.groups.flatMap((g) => g.items.map((i) => i.slug));
  return locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const f = find(lang, slug);
  if (!f) return {};
  return pageMeta(lang, `/services/${slug}`, f.item.title, f.group.blurb);
}

export default async function ServicePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { lang, d, l } = await getLocale(params);
  const f = find(lang, slug);
  if (!f) notFound();
  const { group, item } = f;
  const related = group.items.filter((i) => i.slug !== slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.title,
          description: group.blurb,
          serviceType: group.title,
          url: fullUrl(lang, `/services/${slug}`),
          inLanguage: lang,
          provider: { "@id": `${SITE_URL}/#org` },
          areaServed: "AE",
        }}
      />
      <PageHero eyebrow={group.title} title={item.title}><p>{group.blurb}</p></PageHero>
      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-lg text-neutral-700">{d.services.detailPre}{item.title}{d.services.detailPost}</p>
          <div className="mt-10"><Button href={l("/contact")} variant="light">{d.common.bookCall}</Button></div>
        </div>
        <aside>
          <h2 className="mb-4 text-sm font-bold uppercase text-red-text">{d.services.moreIn} {group.title}</h2>
          <ul className="divide-y divide-line border-y border-line">
            {related.map((r) => (
              <li key={r.slug}><Link href={l(`/services/${r.slug}`)} className="block py-3 font-semibold hover:text-red-text">{r.title}</Link></li>
            ))}
          </ul>
        </aside>
      </section>
      <PinnedScene title={d.services.howTitle} eyebrow={group.title} tone="light" steps={group.process} />
      <Faq
        tone="light"
        copy={{ title: d.faq.askTitle, you: d.faq.you, still: d.faq.still, cta: d.common.startProject }}
        items={d.faq.service.map((i) => ({
          q: i.q.replaceAll("{service}", item.title).replaceAll("{group}", group.title),
          a: i.a.replaceAll("{service}", item.title).replaceAll("{group}", group.title),
        }))}
      />
    </>
  );
}
