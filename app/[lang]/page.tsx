import type { Metadata } from "next";
import { YOUTUBE_CHANNEL, showcase, testimonialVideo } from "@/lib/videos";
import VideoShowcase from "@/components/VideoShowcase";
import PinnedScene from "@/components/PinnedScene";
import HeroVideo from "@/components/HeroVideo";
import FourThings from "@/components/FourThings";
import RecTag from "@/components/RecTag";
import Faq from "@/components/Faq";
import Clients from "@/components/Clients";
import ServiceCarousel from "@/components/ServiceCarousel";
import OpenProject from "@/components/OpenProject";
import Sectors from "@/components/Sectors";
import KindWords from "@/components/KindWords";
import PinSection from "@/components/PinSection";
import HeroFooter from "@/components/HeroFooter";
import Reveal from "@/components/Reveal";
import { CaseCard, ComingSoon, WorkTile } from "@/components/cards";
import { Button, SectionTitle } from "@/components/ui";
import BlogPreview from "@/components/BlogPreview";
import { fmtDate, readMinutes } from "@/lib/blog";
import { showBlog } from "@/lib/flags";
import { getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getDict } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return { ...pageMeta(lang, "/", undefined, d.meta.description), title: { absolute: d.meta.title } };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d, l } = await getLocale(params);
  const h = d.home;
  const label = (slug: string) => d.work.categories.find((c) => c.slug === slug)?.label;

  return (
    <>
      <HeroVideo id="654KuKuYQ-s" playLabel={h.filmCta} closeLabel={d.project.close} ringText={h.filmCta} footer={<HeroFooter stats={h.stats} ticker={h.marquee} />}>
        <div className="hero-in mb-6 sm:mb-8">
          <RecTag label={h.eyebrow.split("·")[1]?.trim() ?? "Dubai"} />
        </div>
        <h1 className="text-[clamp(3.4rem,min(13vw,17vh),11rem)] font-bold uppercase leading-[0.9] tracking-tight">
          <span className="hero-line"><span>{h.h1[0]}</span></span>
          <span className="hero-line"><span className="text-accent">{h.h1[1]}</span></span>
        </h1>
        <div className="hero-in-2 mt-8 flex flex-col gap-8 sm:mt-10 md:max-w-xl">
          <p className="text-base text-white/80 sm:text-lg">{h.intro}</p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button href={l("/contact")} swap>{d.common.contactUs}</Button>
            <Button href={l("/portfolio")} variant="outline">{d.common.seeWork}</Button>
          </div>
        </div>
      </HeroVideo>

      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal from="left">
            <p className="mb-5 text-sm font-semibold text-red-text">{d.nav.about}</p>
            <h2 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-7xl">
              {h.whoTitle.split(h.whoHl).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <span className="bg-accent px-2 [box-decoration-break:clone]">{h.whoHl}</span>}
                </span>
              ))}
            </h2>
            <p className="mt-8 text-xl font-medium text-ink">{h.whoTag}</p>
          </Reveal>
          <Reveal from="right" delay={150}>
            <div className="space-y-6 text-lg leading-relaxed text-neutral-700">
              <p>{h.whoP1}</p>
              <p>{h.whoP2}</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={l("/about")}>{d.nav.about}</Button>
              <Button href={l("/about/brand-assets")} variant="light">{d.nav.brandAssets}</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <PinnedScene eyebrow={d.nav.about} title={h.pillarsTitle} steps={h.pillars.map((p) => ({ t: p.title, d: p.text, points: p.points }))} />

      <FourThings
        title={h.fourTitle}
        cards={h.four.map((c) => ({ title: c.title, text: c.text, cta: c.cta, href: c.slug ? l(`/services/${c.slug}`) : l("/contact") }))}
      />

      <section className="bg-sand">
       <PinSection>
        <div className="mx-auto w-full max-w-6xl px-6">
          <Reveal>
            <SectionTitle intro={h.servicesIntro}>{h.servicesTitle}</SectionTitle>
          </Reveal>
        </div>
        <ServiceCarousel
          drag={d.common.drag}
          prev={d.common.prev}
          next={d.common.next}
          items={d.services.groups.flatMap((g, gi) =>
            g.items.map((it) => ({ href: l(`/services/${it.slug}`), title: it.title, group: g.title, tone: gi === 0 ? ("dark" as const) : ("light" as const), line: h.serviceLines[it.slug as keyof typeof h.serviceLines].line, cta: h.serviceLines[it.slug as keyof typeof h.serviceLines].cta })),
          )}
        />
        <div className="mx-auto mt-6 hidden w-full max-w-6xl flex-wrap gap-3 px-6 sm:flex"><OpenProject className="bg-accent px-7 py-3.5 text-xs font-bold uppercase text-ink transition-colors hover:bg-ink hover:text-white">{d.common.startProject}</OpenProject><Button href={l("/services")} variant="light">{d.nav.services}</Button></div>
       </PinSection>
      </section>

      <Clients title={h.clientsTitle} />

      <Sectors title={h.sectors.title} items={h.sectors.items} />

      <section className="bg-ink py-28 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-4 text-sm font-semibold text-accent">{d.nav.work}</p>
                <h2 className="text-5xl font-semibold leading-[1.05] sm:text-7xl">{h.videosTitle}</h2>
                <p className="mt-5 max-w-md text-lg text-white/60">{h.videosIntro}</p>
              </div>
              <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="bg-accent px-9 py-4 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-white">{d.common.watchMore}</a>
            </div>
          </Reveal>
          <Reveal>
            <VideoShowcase videos={showcase} play={d.common.play} nowLabel={h.now} soon={d.common.comingSoon} />
          </Reveal>
        </div>
      </section>

      {d.work.items.length >= 4 && (
      <section className="bg-sand py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionTitle>{h.recentTitle}</SectionTitle>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {d.work.items.slice(0, 4).map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                <WorkTile title={p.title} label={label(p.category)} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12"><Button href={l("/portfolio")} variant="light">{d.common.viewAllWork}</Button></div>
        </div>
      </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <SectionTitle>{h.caseTitle}</SectionTitle>
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {d.cases.items.map((c, i) => (
            <Reveal key={c.slug} from={i % 2 ? "right" : "left"} delay={i * 100}>
              <CaseCard href={l(`/case-studies/${c.slug}`)} title={c.title} client={c.client} summary={c.summary} />
            </Reveal>
          ))}
        </div>
        <div className="mt-14"><Button href={l("/case-studies")}>{d.common.seeAllCaseStudies}</Button></div>
      </section>

      <section className="bg-white py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">{h.blogTitle}</h2>
              {showBlog && <Button href={l("/blog")} variant="light">{d.common.seeAllArticles}</Button>}
            </div>
          </Reveal>
          {showBlog ? (
            <Reveal>
              <BlogPreview
                cta={d.common.readArticle}
                items={d.blog.posts.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, tag: p.tag, href: l(`/blog/${p.slug}`), date: fmtDate(p.date, lang), meta: `${readMinutes(p, lang)} ${d.blog.minRead}` }))}
              />
            </Reveal>
          ) : (
            <ComingSoon what={d.nav.blog} label={d.common.comingSoon} />
          )}
        </div>
      </section>

      <KindWords
        title={h.kind.title}
        quote={{ text: h.testimonial.quote, name: h.testimonial.name, role: h.testimonial.company }}
        video={{ id: testimonialVideo.id, title: testimonialVideo.title, name: h.kind.videoName, role: h.kind.videoRole, play: d.common.play }}
        empty={{ title: h.kind.emptyTitle, text: h.kind.emptyText, cta: d.common.startProject }}
      />

      <Faq copy={{ title: d.faq.askTitle, you: d.faq.you, still: d.faq.still, cta: d.common.startProject }} items={d.faq.home} />

      <section className="bg-accent py-28 text-ink">
        <Reveal className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl font-semibold leading-tight sm:text-7xl">{h.ctaTitle}</h2>
          <p className="mt-6 text-lg">{h.ctaText}</p>
          <div className="mt-10"><Button href={l("/contact")} variant="light" swap>{d.common.contactUs}</Button></div>
          <p className="mt-12 text-sm font-semibold uppercase">{h.ctaOr}</p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xl font-semibold">
            <a href={`mailto:${d.site.email}`} className="underline decoration-2 underline-offset-4 hover:no-underline">{d.site.email}</a>
            <a href={`tel:${d.site.phone}`} dir="ltr" className="underline decoration-2 underline-offset-4 hover:no-underline">{d.site.phone}</a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
