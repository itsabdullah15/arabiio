import type { Metadata } from "next";
import { ComingSoon, PageHero, PostCard } from "@/components/cards";
import { showBlog } from "@/lib/flags";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/blog", d.blog.title, d.blog.intro, !showBlog);
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d, l } = await getLocale(params);
  return (
    <>
      <PageHero eyebrow={d.blog.eyebrow} title={d.blog.title}><p>{d.blog.intro}</p></PageHero>
      <section className="mx-auto max-w-6xl px-6 py-24">
        {showBlog ? (
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {d.blog.posts.map((p) => (
              <PostCard key={p.slug} href={l(`/blog/${p.slug}`)} title={p.title} date={p.date} excerpt={p.excerpt} cover={`/blog/${p.slug}.svg`} cta={d.common.readArticle} />
            ))}
          </div>
        ) : (
          <ComingSoon what={d.nav.blog} label={d.common.comingSoon} />
        )}
      </section>
    </>
  );
}
