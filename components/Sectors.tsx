import Reveal from "./Reveal";

// Sectors we have worked in, as a large typographic list. Plain statement, no links.
export default function Sectors({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-tight">{title}</h2>
            <p dir="ltr" className="mt-8 flex items-baseline gap-3 text-ink">
              <span className="text-7xl font-bold leading-none text-red sm:text-8xl">{String(items.length).padStart(2, "0")}</span>
              <span className="h-px w-16 bg-ink/40" />
            </p>
          </div>
        </Reveal>
        <ul className="border-b border-ink/25">
          {items.map((s, i) => (
            <li key={s}>
              <Reveal delay={i * 50}>
                <div className="sec-row flex items-baseline gap-6 border-t border-ink/25 px-2 py-5 sm:gap-8 sm:py-6">
                  <span className="relative text-sm font-bold tabular-nums text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sec-name relative text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{s}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
