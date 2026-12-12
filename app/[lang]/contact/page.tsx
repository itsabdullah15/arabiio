import type { Metadata } from "next";
import { Arrow } from "@/components/cards";
import ProjectCard from "@/components/ProjectCard";
import TiltStack from "@/components/TiltStack";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/contact", d.nav.contact, d.contact.text);
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await getLocale(params);
  const c = d.contact;
  const maps = "https://maps.app.goo.gl/nyUhFfXEUsXgEDrq6";
  const embed = "https://www.google.com/maps?q=Arabiio+Social+Media+Marketing+LLC&ll=25.1172011,55.3695698&z=16&output=embed";
  const cards = [
    { label: c.emailLabel, value: d.site.email, href: `mailto:${d.site.email}`, ltr: false, ext: false },
    { label: c.phoneLabel, value: d.site.phone, href: `tel:${d.site.phone}`, ltr: true, ext: false },
    { label: c.visitLabel, value: d.site.address, href: maps, ltr: false, ext: true },
  ];
  return (
    <div className="overflow-hidden bg-ink text-white">
      <div aria-hidden dir="ltr" className="mq-mask overflow-hidden pt-8 sm:pt-12">
        <div className="mq flex w-max items-center gap-12 whitespace-nowrap">
          {[...c.marquee, ...c.marquee, ...c.marquee, ...c.marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-12 text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-none tracking-tight">
              <span className={i % 2 ? "text-white" : "band-outline-light"}>{t}</span>
              <span className="h-3 w-3 rounded-full bg-accent sm:h-4 sm:w-4" />
            </span>
          ))}
        </div>
        <div className="mq mq-rev mt-6 flex w-max items-center gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.25em] text-white/45 sm:mt-8 sm:text-base">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>{d.site.email}</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span dir="ltr">{d.site.phone}</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span>{d.site.name}</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-10 sm:pt-14">
        <TiltStack>
        <ProjectCard
          as="h1"
          title={c.heading}
          text={c.text}
          copy={d.project}
          services={d.services.groups.flatMap((g) => g.items.map((i) => i.title))}
          chips={c.chips}
        />
        </TiltStack>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <ul className="grid gap-px bg-white/15 md:grid-cols-3">
          {cards.map((x) => (
            <li key={x.label} className="bg-ink">
              <a
                href={x.href}
                {...(x.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-start justify-between gap-6 p-8 transition-colors duration-300 hover:bg-accent hover:text-ink"
              >
                <span>
                  <span className="block text-sm font-semibold text-accent transition-colors group-hover:text-ink">{x.label}</span>
                  <span dir={x.ltr ? "ltr" : undefined} className="mt-2 block text-xl font-semibold leading-snug sm:text-2xl">{x.value}</span>
                </span>
                <span className="text-2xl transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"><Arrow /></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <iframe src={embed} title={c.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full border-0 bg-sand" allowFullScreen />
      </section>
    </div>
  );
}
