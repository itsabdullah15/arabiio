import JsonLd from "./JsonLd";
import FaqList from "./FaqList";

export type FaqItem = { q: string; a: string };
type Copy = { title: string; you: string; still?: string; cta?: string };

export default function Faq({ copy, items, tone = "dark" }: { copy: Copy; items: FaqItem[]; tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  const words = copy.title.split(" ");
  return (
    <section className={dark ? "bg-ink text-white" : "bg-sand text-ink"}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
        }}
      />
      <FaqList
        items={items}
        you={copy.you}
        still={copy.still}
        cta={copy.cta}
        tone={tone}
        heading={
          <h2 className={`text-center text-[clamp(3.2rem,12vw,9rem)] font-bold uppercase leading-[0.9] tracking-tight ${dark ? "text-sand" : "text-ink"}`}>
            {words.slice(0, 2).join(" ")}
            <br />
            {words.slice(2).join(" ")}
            <span className="text-accent">.</span>
          </h2>
        }
      />
    </section>
  );
}
