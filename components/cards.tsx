import Link from "next/link";

// A right arrow that points left in right-to-left pages.
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`inline-block h-[1em] w-[1em] align-[-0.12em] rtl:-scale-x-100 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square">
      <path d="M3 12h17M14 6l6 6-6 6" />
    </svg>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:pb-24 md:pt-16">
        {eyebrow && <p className="mb-4 text-sm font-semibold text-accent">{eyebrow}</p>}
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.1] tracking-tight sm:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-white/70">{children}</div>}
      </div>
    </section>
  );
}

export function WorkTile({ title, label }: { title: string; label?: string }) {
  return (
    <div className="group cursor-pointer">
      <div className="flex aspect-[9/16] items-center justify-center overflow-hidden rounded-xl bg-ink text-3xl text-accent transition-transform duration-500 group-hover:scale-[1.03]">▶</div>
      <p className="mt-3 font-semibold">{title}</p>
      {label && <p className="text-sm text-neutral-500">{label}</p>}
    </div>
  );
}

export function CaseCard({ href, title, client, summary }: { href: string; title: string; client: string; summary: string }) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink">
        <span className="absolute start-5 top-5 text-sm font-semibold text-accent">{client}</span>
        <div className="absolute inset-0 flex items-center justify-center text-5xl text-white/10 transition-transform duration-500 group-hover:scale-110">▶</div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-xl font-bold uppercase leading-tight">{title}</h3>
        <Arrow className="text-3xl leading-none transition-transform group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5" />
      </div>
      <p className="mt-2 text-sm text-neutral-600">{summary}</p>
    </Link>
  );
}

export function PostCard({ href, title, date, excerpt, cta, cover, tag, meta, large }: { href: string; title: string; date: string; excerpt: string; cta: string; cover?: string; tag?: string; meta?: string; large?: boolean }) {
  return (
    <Link href={href} className={`group ${large ? "grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14" : "block"}`}>
      {cover && (
        <div className={`overflow-hidden bg-sand ${large ? "aspect-[16/10]" : "mb-5 aspect-[16/10]"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt="" loading={large ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      )}
      <div>
        <p className="flex flex-wrap items-center gap-x-3 text-sm font-semibold">
          {tag && <span className="bg-red px-2.5 py-1 text-xs font-bold uppercase text-white">{tag}</span>}
          <span className="text-neutral-500">{date}{meta ? ` · ${meta}` : ""}</span>
        </p>
        <h3 className={`mt-4 font-semibold leading-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-red ${large ? "text-4xl sm:text-5xl" : "text-2xl"}`}>{title}</h3>
        <p className={`mt-4 text-neutral-600 ${large ? "text-lg" : ""}`}>{excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase">{cta} <span className="transition-transform duration-300 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5"><Arrow /></span></span>
      </div>
    </Link>
  );
}

export function ComingSoon({ what, label }: { what: string; label: string }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border-2 border-dashed border-line bg-sand/50 px-6 py-16 text-center">
      <p className="text-sm font-semibold text-red-text">{what}</p>
      <p className="mt-3 text-4xl font-semibold sm:text-5xl">{label}</p>
    </div>
  );
}
