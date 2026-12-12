import Swap from "./Swap";
import FooterMark from "./FooterMark";
import Image from "next/image";
import Link from "next/link";
import type { Dict } from "@/lib/i18n/en";
import type { MenuGroup } from "@/lib/i18n";
import { Arrow } from "./cards";
import Reveal from "./Reveal";
import Scene from "./Scene";
import { socials } from "@/lib/social";

type Menus = { services: MenuGroup[]; work: MenuGroup[]; about: MenuGroup[] };

export default function Footer({ lang, d, menus }: { lang: string; d: Dict; menus: Menus }) {
  const cols = [
    { title: d.footer.whatWeDo, links: menus.services.flatMap((g) => g.links) },
    { title: d.footer.ourWork, links: menus.work[0].links },
    { title: d.footer.aboutUs, links: menus.about[0].links },
  ];
  return (
    <footer className="bg-ink text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <h2 className="text-5xl font-semibold leading-[1.05] sm:text-6xl">{d.footer.followTitle}</h2>
            <p className="mt-6 max-w-xs text-lg text-white/60">{d.footer.followText}</p>
            <Scene variant="orbit" tone="dark" className="mt-8 h-72 w-full" />
          </div>
          <ul className="border-t border-white/20">
            {socials.map((s, i) => (
              <li key={s.name} className="border-b border-white/20">
                <Reveal from={i % 2 ? "right" : "left"} delay={i * 70}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer me" className="soc-row group relative flex items-center gap-5 overflow-hidden px-2 py-7 sm:gap-8 sm:py-9">
                    <span className="relative z-10 w-8 text-sm font-semibold text-white/40 transition-colors group-hover:text-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative z-10 min-w-0">
                      <span className="soc-name block text-4xl font-semibold sm:text-5xl">{s.name}</span>
                      <span dir="ltr" className="mt-1 block text-sm text-white/50 transition-colors group-hover:text-ink/70">{s.handle} · {d.footer.socialHooks[i]}</span>
                    </span>
                    <span className="soc-arrow relative z-10 ms-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-xl transition-colors group-hover:border-ink"><Arrow /></span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Image src="/logo-white.png" alt={d.site.name} width={421} height={255} className="h-auto w-28" />
          <p className="mt-3 max-w-xs text-white/60">{d.site.tagline}. {d.footer.blurb}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-sm font-semibold text-accent">{c.title}</h3>
            <ul className="space-y-2 text-sm text-white/80">
              {c.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-accent">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 text-sm font-semibold text-accent">{d.footer.letsTalk}</h3>
          <ul className="space-y-2 text-white/80">
            <li><a href={`mailto:${d.site.email}`} className="hover:text-accent">{d.site.email}</a></li>
            <li><a href={`tel:${d.site.phone}`} dir="ltr" className="hover:text-accent">{d.site.phone}</a></li>
            <li className="text-sm text-white/60">{d.site.address}</li>
          </ul>
          <Link href={`/${lang}/contact`} className="mt-5 inline-block bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink hover:bg-white"><Swap>{d.common.contactUs}</Swap></Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-6 text-sm text-white/50">
          <p>© 2026 {d.site.name}. {d.footer.rights}.</p>
          <p>{d.site.tagline}</p>
        </div>
        <div aria-hidden className="mx-auto max-w-5xl select-none px-6 pb-6 pt-4">
          <FooterMark />
        </div>
      </div>
    </footer>
  );
}
