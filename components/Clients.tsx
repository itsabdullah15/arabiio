import Image from "next/image";
import { clients } from "@/lib/clients";

function Row({ items, reverse }: { items: typeof clients; reverse?: boolean }) {
  // The list is doubled so the loop is seamless; dir="ltr" keeps the direction the same in Arabic pages too.
  const loop = [...items, ...items];
  return (
    <div dir="ltr" className="clients-mask overflow-hidden">
      <ul className={`clients-track flex w-max items-center gap-20 py-4 ${reverse ? "is-reverse" : ""}`}>
        {loop.map((c, i) => (
          <li key={i} aria-hidden={i >= items.length} className="shrink-0">
            <Image src={`/clients/${c.file}`} alt={i >= items.length ? "" : c.name} width={371} height={191} loading="lazy" className="h-20 w-auto object-contain sm:h-24" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Clients({ title }: { title: string }) {
  const half = Math.ceil(clients.length / 2);
  return (
    <section className="bg-[#f7e6d7] py-24">
      <h2 className="mb-14 px-6 text-center text-4xl font-semibold sm:text-5xl">{title}</h2>
      <div className="space-y-6">
        <Row items={clients.slice(0, half)} />
        <Row items={clients.slice(half)} reverse />
      </div>
    </section>
  );
}
