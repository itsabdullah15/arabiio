import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/cards";
import Reveal from "@/components/Reveal";
import { getDict, getLocale, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/about/brand-assets", d.brand.title, d.brand.intro);
}

const colours = [
  { hex: "#f84c44", rgb: "248, 76, 68", swatch: "bg-red", text: "text-white", share: 10 },
  { hex: "#fdc13a", rgb: "253, 193, 58", swatch: "bg-accent", text: "text-ink", share: 20 },
  { hex: "#182433", rgb: "24, 36, 51", swatch: "bg-ink", text: "text-white", share: 45 },
  { hex: "#f4f1ea", rgb: "244, 241, 234", swatch: "bg-sand", text: "text-ink", share: 25 },
];

const logos = [
  { file: "color", bg: "bg-white border border-line" },
  { file: "white", bg: "bg-ink" },
  { file: "yellow", bg: "bg-ink" },
  { file: "red", bg: "bg-sand" },
  { file: "navy", bg: "bg-accent" },
  { file: "white", bg: "bg-red" },
];
const formats = ["png", "svg", "pdf"] as const;

export default async function BrandAssetsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await getLocale(params);
  const b = d.brand;
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title}><p>{b.intro}</p></PageHero>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">{b.logoTitle}</h2>
        <p className="mt-3 max-w-2xl text-neutral-600">{b.logoNote}</p>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {logos.map((x, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <div className={`flex h-56 items-center justify-center ${x.bg}`}>
                <Image src={`/brand/arabiio-logo-${x.file}.svg`} alt={b.logoLabels[i]} width={1216} height={680} unoptimized className="h-auto w-56" />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="font-semibold">{b.logoLabels[i]}</p>
                <div className="flex gap-2" dir="ltr">
                  {formats.map((f) => (
                    <a key={f} href={`/brand/arabiio-logo-${x.file}.${f}`} download className="border-2 border-ink px-3 py-1.5 text-xs font-bold uppercase transition-colors hover:bg-ink hover:text-white" aria-label={`${d.common.download} ${b.logoLabels[i]} ${f.toUpperCase()}`}>{f}</a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold">{b.colours}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {colours.map((c, i) => (
              <div key={c.hex} className={`flex min-h-64 flex-col justify-between p-6 ${c.swatch} ${c.text} ${i === 3 ? "border border-line" : ""}`}>
                <p className="text-xl font-bold">{b.colourNames[i]}</p>
                <div>
                  <p className="text-sm leading-snug opacity-80">{b.colourRoles[i]}</p>
                  <p dir="ltr" className="mt-4 text-sm font-semibold">{c.hex}</p>
                  <p dir="ltr" className="text-sm opacity-70">RGB {c.rgb}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-16 text-xl font-semibold">{b.ratioTitle}</h3>
          <div dir="ltr" className="mt-5 flex h-14 overflow-hidden border border-line">
            {colours.map((c) => (
              <div key={c.hex} className={`flex items-center justify-center text-sm font-bold ${c.swatch} ${c.text}`} style={{ width: `${c.share}%` }}>{c.share}%</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">{b.usageTitle}</h2>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {b.usage.map((u, i) => (
            <div key={u.t}>
              <div className={`flex h-56 flex-col items-start justify-center gap-4 p-6 ${i === 2 ? "bg-red text-white" : i === 3 ? "bg-ink text-red" : "border border-line bg-white text-ink"}`}>
                {i === 0 && (
                  <>
                    <span className="bg-red px-6 py-3 text-sm font-bold uppercase text-white">{d.common.startProject}</span>
                    <span className="text-sm font-semibold text-red-text underline">{d.nav.work}</span>
                  </>
                )}
                {i === 1 && <p className="text-4xl font-bold leading-tight">{d.home.h1[0]}<span className="text-red">{d.home.h1[1]}</span></p>}
                {i === 2 && <p className="text-3xl font-bold leading-tight">{d.home.fourTitle}</p>}
                {i === 3 && <p className="text-3xl font-bold leading-tight">{d.home.h1[0]}{d.home.h1[1]}</p>}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span aria-hidden className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-sm font-bold text-white ${i === 3 ? "bg-ink" : "bg-red"}`}>{i === 3 ? "×" : "✓"}</span>
                <div>
                  <h3 className="font-semibold">{u.t}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{u.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
