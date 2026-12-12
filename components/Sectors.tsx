import Reveal from "./Reveal";

// A wall of sector pills. They are not links, just a plain statement of where we have worked.
export default function Sectors({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="bg-sand py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,8vw,6rem)] font-bold uppercase leading-[0.95] tracking-tight">{title}</h2>
        </Reveal>
        <ul className="mt-12 flex flex-wrap gap-3 sm:gap-4">
          {items.map((s, i) => (
            <li key={s}>
              <Reveal delay={i * 60}>
                <span className="sector-pill inline-block rounded-full border-2 border-ink px-6 py-3 text-lg font-semibold sm:px-8 sm:py-4 sm:text-2xl">{s}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
