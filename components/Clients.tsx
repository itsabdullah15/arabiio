import Image from "next/image";
import { clients } from "@/lib/clients";

function Row({ items, reverse }: { items: typeof clients; reverse?: boolean }) {
  // The list is doubled so the loop is seamless; dir="ltr" keeps the direction the same in Arabic pages too.
  const loop = [...items, ...items];
  return (
    <div dir="ltr" className="clients-mask overflow-hidden">
      <ul className={`clients-track flex w-max items-center gap-5 py-2 ${reverse ? "is-reverse" : ""}`}>
        {loop.map((c, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex h-28 w-52 shrink-0 items-center justify-center rounded-2xl bg-white px-6 sm:h-32 sm:w-60">
            <Image src={`/clients/${c.file}`} alt={i >= items.length ? "" : c.name} width={371} height={191} loading="lazy" className="h-auto max-h-[62%] w-auto max-w-full object-contain" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Clients({ title }: { title: string }) {
  const half = Math.ceil(clients.length / 2);
  return (
    <section className="relative overflow-hidden border-t-4 border-red bg-ink py-24 text-white sm:py-28">
      <div className="relative mx-auto mb-14 flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6">
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{title}</h2>
        <p dir="ltr" className="text-7xl font-bold leading-none text-accent sm:text-8xl">{clients.length}<span className="text-red">+</span></p>
      </div>
      <div className="relative space-y-5">
        <Row items={clients.slice(0, half)} />
        <Row items={clients.slice(half)} reverse />
      </div>
    </section>
  );
}
