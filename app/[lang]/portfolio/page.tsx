import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, WorkTile } from "@/components/cards";
import YouTube from "@/components/YouTube";
import { videos } from "@/lib/videos";
import VimeoCard from "@/components/VimeoCard";
import { vimeoGroups, VIMEO_PROFILE } from "@/lib/vimeo";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/portfolio", d.nav.work, d.work.title + ". " + d.meta.description);
}

export default async function PortfolioPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d, l } = await getLocale(params);
  const w = d.work;
  return (
    <>
      <PageHero eyebrow={w.eyebrow} title={w.title}>
        <p>{w.introPre}<Link href={l("/case-studies")} className="text-red-text underline">{w.introLink}</Link>{w.introPost}</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-6 py-16">
        {w.categories.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-8 border-b border-line py-14 last:border-0">
            <h2 className="mb-8 text-3xl font-semibold">{c.label}</h2>
            {(() => {
              const items = w.items.filter((p) => p.category === c.slug);
              const vids = videos.filter((v) => v.category === c.slug);
              return vids.length ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {vids.map((v) => <YouTube key={v.id} id={v.id} title={v.title} play={d.common.play} />)}
                </div>
              ) : items.length ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((p, i) => <WorkTile key={i} title={p.title} />)}
                </div>
              ) : (
                <p className="text-neutral-500">{w.emptyCategory}</p>
              );
            })()}
          </section>
        ))}
        <section id="more-films" className="scroll-mt-8 py-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold">{lang === "ar" ? "المزيد من أعمالنا" : "More of our films"}</h2>
            <a href={VIMEO_PROFILE} target="_blank" rel="noopener noreferrer" className="text-red-text underline">{lang === "ar" ? "شاهد الكل على Vimeo" : "See all on Vimeo"}</a>
          </div>
          {vimeoGroups.map((g) => {
            const wide = g.items.filter((v) => !v.vertical);
            const tall = g.items.filter((v) => v.vertical);
            return (
              <div key={g.slug} id={g.slug} className="mb-14 scroll-mt-8 last:mb-0">
                <h3 className="mb-6 text-xl font-semibold">{lang === "ar" ? g.ar : g.en}</h3>
                {wide.length > 0 && (
                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {wide.map((v) => <VimeoCard key={v.id} id={v.id} title={v.title} play={d.common.play} />)}
                  </div>
                )}
                {tall.length > 0 && (
                  <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                    {tall.map((v) => <VimeoCard key={v.id} id={v.id} title={v.title} play={d.common.play} vertical />)}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
}
