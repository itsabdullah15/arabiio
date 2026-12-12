import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, PostCard } from "@/components/cards";
import OpenProject from "@/components/OpenProject";
import PostToc from "@/components/PostToc";
import Reveal from "@/components/Reveal";
import ShareLinks from "@/components/ShareLinks";
import { showBlog } from "@/lib/flags";
import { fmtDate, readMinutes } from "@/lib/blog";
import { getDict, getLocale, isLocale, locales } from "@/lib/i18n";
import { SITE_URL, fullUrl, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  if (!showBlog) return [{ lang: "en", slug: "_" }]; // no posts published yet; keeps the route buildable
  const slugs = getDict("en").blog.posts.map((p) => p.slug);
  return locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const p = getDict(lang).blog.posts.find((x) => x.slug === slug);
  return p ? pageMeta(lang, `/blog/${slug}`, p.title, p.excerpt) : {};
}

export default async function PostPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { lang, d, l } = await getLocale(params);
  const b = d.blog;
  const idx = b.posts.findIndex((p) => p.slug === slug);
  if (!showBlog || idx < 0) notFound();
  const post = b.posts[idx];
  const others = b.posts.filter((p) => p.slug !== slug);
  const toc = post.sections.map((s, i) => ({ id: `s${i + 1}`, label: s.h }));
  const url = `${SITE_URL}${fullUrl(lang, `/blog/${slug}`).replace(SITE_URL, "")}`;
  const mid = Math.min(2, post.sections.length - 1);
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-10 md:pb-20 md:pt-16">
          <Link href={l("/blog")} className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-accent">
            <span className="rtl:rotate-180"><Arrow className="-scale-x-100" /></span> {b.title}
          </Link>
          <p className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <span className="bg-red px-2.5 py-1 text-xs font-bold uppercase text-white">{post.tag}</span>
            <span className="text-white/60">{fmtDate(post.date, lang)} · {readMinutes(post, lang)} {b.minRead}</span>
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">{post.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">{post.excerpt}</p>
          <p className="mt-8 text-sm font-semibold text-accent">{b.byline}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <div className="-mt-6 aspect-[21/9] overflow-hidden bg-sand md:-mt-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/blog/${post.slug}.svg`} alt="" className="h-full w-full object-cover" />
        </div>

        <div className="grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20 lg:py-24">
          <article className="max-w-2xl">
            <div className="mb-12 lg:hidden"><PostToc title={b.tocTitle} items={toc} /></div>
            {post.sections.map((s, i) => (
              <div key={s.h}>
                <section id={`s${i + 1}`} className="scroll-mt-28 border-t border-line pb-12 pt-8 first:border-0 first:pt-0">
                  <p className="text-sm font-bold tabular-nums text-red-text">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{s.h}</h2>
                  <div className="mt-5 space-y-5">
                    {s.p.map((t, k) => (
                      <p key={k} className={i === 0 && k === 0 ? "text-xl leading-9 text-ink" : "text-lg leading-8 text-neutral-700"}>{t}</p>
                    ))}
                  </div>
                </section>
                {i === mid && (
                  <Reveal>
                    <blockquote className="my-6 border-s-4 border-red py-2 ps-6 text-3xl font-semibold leading-snug sm:text-4xl">{post.pull}</blockquote>
                  </Reveal>
                )}
              </div>
            ))}
            <div className="mt-6 border-t-2 border-ink pt-8 lg:hidden">
              <ShareLinks title={post.title} label={b.share} copy={b.copyLink} copied={b.copied} url={url} />
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-8 space-y-12">
              <PostToc title={b.tocTitle} items={toc} />
              <ShareLinks title={post.title} label={b.share} copy={b.copyLink} copied={b.copied} url={url} />
            </div>
          </aside>
        </div>
      </div>

      <section className="bg-red text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">{b.ctaTitle}</h2>
            <p className="mt-3 max-w-lg text-white/85">{b.ctaText}</p>
          </div>
          <OpenProject className="shrink-0 bg-ink px-8 py-4 text-sm font-bold uppercase text-white transition-colors hover:bg-white hover:text-ink">{d.common.startProject}</OpenProject>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 border-t-2 border-ink pt-6 text-2xl font-semibold">{b.keepReading}</h2>
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {others.map((p) => (
            <PostCard key={p.slug} href={l(`/blog/${p.slug}`)} title={p.title} date={fmtDate(p.date, lang)} excerpt={p.excerpt} tag={p.tag} meta={`${readMinutes(p, lang)} ${b.minRead}`} cover={`/blog/${p.slug}.svg`} cta={d.common.readArticle} />
          ))}
        </div>
      </section>
    </>
  );
}
