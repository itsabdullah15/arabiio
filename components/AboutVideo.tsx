import YouTube from "./YouTube";

// Shows the About film when an id is set in lib/videos.ts, and a styled placeholder until then.
export default function AboutVideo({ id, play, soon }: { id: string | null; play: string; soon: string }) {
  if (id) return <YouTube id={id} title={soon} play={play} />;
  return (
    <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-[#0f1a27]">
      {[["left-5 top-5 border-s-2 border-t-2"], ["right-5 top-5 border-e-2 border-t-2"], ["bottom-5 left-5 border-b-2 border-s-2"], ["bottom-5 right-5 border-b-2 border-e-2"]].map(([c]) => (
        <span key={c} aria-hidden className={`absolute h-7 w-7 border-accent ${c}`} />
      ))}
      <div className="flex flex-col items-center gap-5 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-ink">
          <svg viewBox="0 0 24 24" className="h-8 w-8 rtl:-scale-x-100" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
        </span>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/60">{soon}</p>
      </div>
    </div>
  );
}
