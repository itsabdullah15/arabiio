// The base of the hero: four numbers in a quiet row, then a yellow ticker of what we make.
export default function HeroFooter({ stats, ticker }: { stats: { n: string; t: string }[]; ticker: string[] }) {
  const row = [...ticker, ...ticker];
  return (
    <div className="relative z-10 hero-in-2">
      <div className="mx-auto max-w-6xl px-6">
        <dl className="grid grid-cols-2 border-t border-white/20 sm:grid-cols-4">
          {stats.map((s, i) => {
            const m = s.n.match(/^([+]?)(\d+[A-Za-z]*)([+]?)$/);
            return (
              <div key={s.t} className={`py-5 sm:py-7 ${i % 2 ? "ps-5" : ""} ${i < 2 ? "border-b border-white/20 sm:border-b-0" : ""} ${i > 0 ? "sm:border-s sm:border-white/20 sm:ps-7" : ""}`}>
                <dt dir="ltr" className="text-4xl font-bold leading-none tracking-tight sm:text-5xl rtl:text-end">
                  {m ? <>{m[1] && <span className="text-accent">{m[1]}</span>}{m[2]}{m[3] && <span className="text-accent">{m[3]}</span>}</> : s.n}
                </dt>
                <dd className="mt-2 text-xs font-semibold uppercase tracking-wide text-white/65 sm:text-[13px]">{s.t}</dd>
              </div>
            );
          })}
        </dl>
      </div>
      <div className="overflow-hidden bg-accent py-3.5 text-ink" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-[0.14em] sm:text-base">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="h-1.5 w-1.5 rotate-45 bg-ink" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
