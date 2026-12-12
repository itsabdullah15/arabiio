import type { Metadata } from "next";
import { PageHero, ComingSoon } from "@/components/cards";
import CrewGrid from "@/components/CrewGrid";
import OpenProject from "@/components/OpenProject";
import Reveal from "@/components/Reveal";
import TeamStack from "@/components/TeamStack";
import { showTeam } from "@/lib/flags";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { people } from "@/lib/team";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about/team", d.team.title, d.team.intro, !showTeam);
}

export default async function TeamPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d, lang } = await getLocale(params);
  const role = (p: (typeof people)[number]) => (lang === "ar" ? p.roleAr : p.role);
  const lead = people.filter((p) => !p.crew).map((p) => ({ name: p.name, role: role(p), years: p.years, photo: p.photo, linkedin: p.linkedin }));
  const crew = people.filter((p) => p.crew).map((p) => ({ name: p.name, role: role(p), years: p.years, photo: p.photo, linkedin: p.linkedin, dept: p.dept ?? "production" }));
  return (
    <>
      <PageHero eyebrow={d.team.eyebrow} title={d.team.title}><p>{d.team.intro}</p></PageHero>
      {showTeam ? (
        <>
          <TeamStack people={lead} yrs={d.team.yrs} />
          <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <Reveal><h2 className="mb-10 text-[clamp(3rem,9vw,7rem)] font-bold uppercase leading-[0.95] tracking-tight">{d.team.crew}</h2></Reveal>
            <CrewGrid crew={crew} yrs={d.team.yrs} filters={d.team.filters} />
          </section>
          <section className="bg-accent py-20 text-ink sm:py-28">
            <Reveal className="mx-auto max-w-4xl px-6 text-center">
              <h2 className="text-4xl font-bold sm:text-6xl">{d.team.closeTitle}</h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-ink/75">{d.team.closeText}</p>
              <OpenProject className="mt-10 bg-ink px-9 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-ink">{d.common.startProject}</OpenProject>
            </Reveal>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-6xl px-6 py-24"><ComingSoon what={d.nav.team} label={d.common.comingSoon} /></section>
      )}
    </>
  );
}
