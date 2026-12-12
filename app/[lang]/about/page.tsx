import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AboutVideo from "@/components/AboutVideo";
import ClientWall from "@/components/ClientWall";
import Reveal from "@/components/Reveal";
import TeamFaces from "@/components/TeamFaces";
import { Button } from "@/components/ui";
import { clients } from "@/lib/clients";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { people } from "@/lib/team";
import { aboutVideoId } from "@/lib/videos";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about", d.nav.whoWeAre, d.home.whoP1);
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d, l } = await getLocale(params);
  const a = d.about;
  const founder = people[0];
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="absolute -end-20 -top-48 h-[clamp(14rem,28vw,26rem)] w-[clamp(14rem,28vw,26rem)] rounded-full bg-red sm:-top-44" />
        <div aria-hidden className="absolute bottom-40 start-[8%] hidden h-5 w-5 rotate-45 bg-accent sm:block" />
        <div className="relative mx-auto max-w-6xl px-6 pb-44 pt-12 sm:pb-60 sm:pt-20">
          <p className="mb-6 flex items-center gap-4 text-sm font-semibold text-accent">
            <span aria-hidden className="h-1 w-10 bg-red" />
            {a.eyebrow}
          </p>
          <h1 className="text-[clamp(4.5rem,18vw,14rem)] font-bold leading-[0.86] tracking-tighter">
            {d.site.name}
            <span aria-hidden className="ms-1 inline-block h-[0.14em] w-[0.14em] bg-red align-baseline sm:ms-2" />
          </h1>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <p className="border-s-4 border-red ps-5 text-2xl font-medium leading-snug text-white sm:text-3xl">{a.title}</p>
            <div className="space-y-5 text-lg leading-relaxed text-white/70">
              <p>{d.home.whoP1}</p>
              <p>{d.home.whoP2}</p>
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-t border-white/20 sm:grid-cols-4">
            {d.home.stats.map((s, i) => {
              const m = s.n.match(/^(\d+[A-Za-z]*)(\+?)$/);
              return (
                <div key={s.t} className={`py-6 ${i > 0 ? "sm:border-s sm:border-white/20 sm:ps-7" : ""} ${i % 2 ? "ps-5" : ""}`}>
                  <dt dir="ltr" className="text-4xl font-bold leading-none tracking-tight sm:text-5xl rtl:text-end">
                    {m ? <>{m[1]}<span className="text-red">{m[2]}</span></> : s.n}
                  </dt>
                  <dd className="mt-2 text-xs font-semibold uppercase tracking-wide text-white/65 sm:text-[13px]">{s.t}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className="flow-root bg-sand pb-24 sm:pb-32">
      <div className="relative z-10 mx-auto -mt-28 max-w-5xl px-6 sm:-mt-44">
        <Reveal from="clip">
          <AboutVideo id={aboutVideoId} play={d.common.play} soon={a.videoSoon} />
        </Reveal>
      </div>
        <div className="mx-auto mt-24 grid max-w-6xl gap-5 px-6 sm:mt-32 lg:grid-cols-2">
          {[
            { n: "01", label: a.visionLabel, text: a.visionText, tone: "bg-red text-white", num: "text-white/30" },
            { n: "02", label: a.missionLabel, text: a.missionText, tone: "bg-accent text-ink", num: "text-ink/15" },
          ].map((x, i) => (
            <Reveal key={x.n} delay={i * 140} from="clip">
              <div className={`group relative flex min-h-[26rem] flex-col justify-between overflow-hidden p-8 transition-transform duration-500 hover:-translate-y-2 sm:min-h-[32rem] sm:p-12 ${x.tone}`}>
                <span aria-hidden dir="ltr" className={`pointer-events-none absolute end-6 top-3 text-8xl font-bold leading-none transition-transform duration-700 group-hover:scale-110 sm:text-9xl ${x.num}`}>{x.n}</span>
                <p className="relative text-sm font-bold uppercase tracking-[0.2em]">{x.label}</p>
                <p className="relative max-w-md text-3xl font-semibold leading-[1.15] tracking-tight sm:text-[2.6rem]">{x.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
          <Reveal from="left">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-sand lg:max-w-none">
              <Image src={founder.photo} alt={founder.name} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover grayscale transition-[filter,transform] duration-700 hover:scale-105 hover:grayscale-0" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-red" />
            </div>
          </Reveal>
          <Reveal from="right" delay={120}>
            <p className="text-sm font-bold uppercase tracking-wide text-red-text">{a.founderEyebrow}</p>
            <h2 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">{founder.name}</h2>
            <p className="mt-4 text-xl text-neutral-600">{lang === "ar" ? founder.roleAr : founder.role}</p>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-neutral-700">{a.founderBio}</p>
            <div className="mt-8 flex items-baseline gap-4 border-t border-line pt-8">
              <span dir="ltr" className="text-7xl font-bold leading-none text-red">{founder.years}</span>
              <span className="text-lg font-semibold">{a.yearsLabel}</span>
            </div>
            {founder.linkedin && (
              <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block border-2 border-ink px-7 py-3 text-sm font-bold uppercase transition-colors hover:bg-ink hover:text-white">{a.linkedin}</a>
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-wide text-accent">{a.teamEyebrow}</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{d.team.intro}</h2>
            <p className="mt-6 max-w-md text-lg text-white/65">{a.teamText}</p>
            <Link href={l("/about/team")} className="mt-9 inline-block bg-accent px-9 py-4 text-sm font-bold uppercase text-ink transition-colors hover:bg-white">{a.meetTeam}</Link>
          </Reveal>
          <Reveal delay={150}>
            <TeamFaces />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-24 text-white sm:pb-32">
        <div className="mx-auto max-w-6xl border-t border-white/15 px-6 pt-24 sm:pt-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{a.clientsTitle}</h2>
            <p className="text-white/60"><span dir="ltr" className="me-3 text-5xl font-bold text-accent">{clients.length}</span>{a.clientsNote}</p>
          </div>
          <ClientWall items={clients} soundOn={a.soundOn} soundOff={a.soundOff} soundEnable={a.soundEnable} />
        </div>
      </section>

      <section className="bg-accent text-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{d.home.ctaTitle}</h2>
            <p className="mt-4 max-w-lg text-lg text-ink/75">{d.home.ctaText}</p>
          </div>
          <Button href={l("/contact")} variant="light" swap>{d.common.contactUs}</Button>
        </div>
      </section>
    </>
  );
}
