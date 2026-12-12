import type { Metadata } from "next";
import { ComingSoon, PageHero, PostCard } from "@/components/cards";
import Reveal from "@/components/Reveal";
import { showBlog } from "@/lib/flags";
import { fmtDate, readMinutes } from "@/lib/blog";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/blog", d.blog.title, d.blog.intro, !showBlog);
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d, l } = await getLocale(params);
  const b = d.blog;
  const card = (p: (typeof b.posts)[number], large = false) => (
    <PostCard
      key={p.slug}
      large={large}
      href={l(`/blog/${p.slug}`)}
      title={p.title}
      date={fmtDate(p.date, lang)}
      excerpt={p.excerpt}
      tag={p.tag}
      meta={`${readMinutes(p, lang)} ${b.minRead}`}
      cover={`/blog/${p.slug}.svg`}
      cta={d.common.readArticle}
    />
  );
  const [first, ...rest] = b.posts;
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title}><p>{b.intro}</p></PageHero>
      <section className="mx-auto max-w-6xl px-6 py-20">
        {showBlog ? (
          <>
            <Reveal>
              <p className="mb-6 text-sm font-bold uppercase tracking-wide text-red-text">{b.latest}</p>
              {card(first, true)}
            </Reveal>
            <h2 className="mb-10 mt-24 border-t-2 border-ink pt-6 text-2xl font-semibold">{b.more}</h2>
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
              {rest.map((p, i) => <Reveal key={p.slug} delay={i * 100}>{card(p)}</Reveal>)}
            </div>
          </>
        ) : (
          <ComingSoon what={d.nav.blog} label={d.common.comingSoon} />
        )}
      </section>
    </>
  );
}
