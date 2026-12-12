import Link from "next/link";
import { Arrow } from "./cards";

type Post = { slug: string; title: string; excerpt: string; tag: string };
type Item = Post & { href: string; date: string; meta: string };

// Home page blog block: one large lead article and the rest as a compact list.
export default function BlogPreview({ items, cta }: { items: Item[]; cta: string }) {
  const [lead, ...rest] = items;
  return (
    <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <Link href={lead.href} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/blog/${lead.slug}.svg`} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute start-0 top-0 bg-red px-3 py-1.5 text-xs font-bold uppercase text-white">{lead.tag}</span>
        </div>
        <p className="mt-6 text-sm font-semibold text-neutral-500">{lead.date} · {lead.meta}</p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-red sm:text-4xl">{lead.title}</h3>
        <p className="mt-4 max-w-xl text-lg text-neutral-600">{lead.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase">{cta} <span className="transition-transform duration-300 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5"><Arrow /></span></span>
      </Link>
      <ul className="border-t-2 border-ink">
        {rest.map((p, i) => (
          <li key={p.slug} className="border-b border-ink/20">
            <Link href={p.href} className="group flex gap-5 py-7">
              <span dir="ltr" className="pt-1 text-sm font-bold tabular-nums text-red-text">{String(i + 2).padStart(2, "0")}</span>
              <span className="block">
                <span className="text-xs font-bold uppercase tracking-wide text-neutral-500">{p.tag} · {p.date}</span>
                <span className="mt-2 block text-2xl font-semibold leading-snug transition-colors group-hover:text-red-text">{p.title}</span>
                <span className="mt-2 block text-neutral-600">{p.excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
