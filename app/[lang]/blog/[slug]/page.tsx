import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/cards";
import { showBlog } from "@/lib/flags";
import { getDict, getLocale, isLocale, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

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
  const { d } = await getLocale(params);
  const post = d.blog.posts.find((p) => p.slug === slug);
  if (!showBlog || !post) notFound();
  return (
    <>
      <PageHero eyebrow={`${d.blog.eyebrow} · ${post.date}`} title={post.title} />
      <article className="mx-auto max-w-3xl px-6 py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/blog/${post.slug}.svg`} alt="" className="mb-12 aspect-[16/10] w-full object-cover" />
        <div className="space-y-6 text-lg leading-relaxed text-neutral-700">
          {post.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </article>
    </>
  );
}
