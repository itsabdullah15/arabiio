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

export function PostCard({ href, title, date, excerpt, cta, cover }: { href: string; title: string; date: string; excerpt: string; cta: string; cover?: string }) {
  return (
    <Link href={href} className="group block">
      {cover && (
        <div className="mb-5 aspect-[16/10] overflow-hidden bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      )}
      <p className="text-sm font-semibold text-red-text">{date}</p>
      <h3 className="mt-2 text-2xl font-semibold leading-snug group-hover:underline">{title}</h3>
      <p className="mt-3 text-neutral-600">{excerpt}</p>
      <span className="mt-4 inline-block text-sm font-bold uppercase">{cta} <Arrow /></span>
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
