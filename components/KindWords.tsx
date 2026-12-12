import Reveal from "./Reveal";
import YouTube from "./YouTube";
import OpenProject from "./OpenProject";

type Props = {
  title: string;
  quote: { text: string; name: string; role: string };
  video: { id: string; title: string; name: string; role: string; play: string };
  empty: { title: string; text: string; cta: string };
};

const Bubble = ({ tone }: { tone: string }) => (
  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink ${tone}`}>
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#182433" aria-hidden><path d="M12 3C6.5 3 2 6.6 2 11c0 2.3 1.2 4.4 3.2 5.8L4 21l4.6-2.2c1.1.3 2.2.4 3.4.4 5.5 0 10-3.6 10-8s-4.5-8-10-8z" /></svg>
  </span>
);

// Three tilted white cards on a warm panel: a written quote, a video testimonial, and an open invitation.
export default function KindWords({ title, quote, video, empty }: Props) {
  const card = "kw-card flex flex-col rounded-[2rem] bg-white p-7 text-ink shadow-[0_30px_60px_-40px_rgba(24,36,51,.5)] sm:p-9";
  return (
    <section className="overflow-hidden bg-[#f7e6d7] py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-[clamp(3.5rem,13vw,10rem)] font-bold uppercase leading-[0.9] tracking-tight">{title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-start">
          <Reveal>
            <figure className={`${card} kw-a`}>
              <Bubble tone="bg-accent" />
              <blockquote className="mt-7 text-lg font-medium leading-relaxed">&ldquo;{quote.text}&rdquo;</blockquote>
              <figcaption className="mt-8 border-t border-ink/15 pt-5">
                <p className="font-bold">{quote.name}</p>
                <p className="text-sm text-ink/60">{quote.role}</p>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={120}>
            <div className={`${card} kw-b`}>
              <Bubble tone="bg-red" />
              <div className="mt-7 overflow-hidden rounded-2xl">
                <YouTube id={video.id} title={video.title} play={video.play} />
              </div>
              <div className="mt-6 border-t border-ink/15 pt-5">
                <p className="font-bold">{video.name}</p>
                <p className="text-sm text-ink/60">{video.role}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className={`${card} kw-c !bg-ink !text-white`}>
              <Bubble tone="bg-white" />
              <p className="mt-7 text-3xl font-bold leading-tight">{empty.title}</p>
              <p className="mt-4 text-white/70">{empty.text}</p>
              <OpenProject className="mt-8 self-start rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase text-ink transition-colors hover:bg-white">{empty.cta}</OpenProject>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
