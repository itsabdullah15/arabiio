import Link from "next/link";
import Swap from "./Swap";

export function Button({
  href,
  children,
  variant = "solid",
  swap = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light";
  swap?: boolean;
}) {
  const styles = {
    solid: "bg-accent text-ink hover:bg-ink hover:text-white",
    outline: "border-2 border-white/70 text-white hover:border-accent hover:text-accent",
    light: "bg-ink text-white hover:bg-accent hover:text-ink",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-block px-6 py-3.5 text-xs font-bold uppercase tracking-wide transition-colors sm:px-9 sm:py-4 sm:text-sm ${styles}`}
    >
      {swap ? <Swap>{children}</Swap> : children}
    </Link>
  );
}

export function SectionTitle({ eyebrow, intro, children }: { eyebrow?: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="mb-12 max-w-2xl">
      {eyebrow && <p className="mb-3 text-sm font-semibold text-red-text">{eyebrow}</p>}
      <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{children}</h2>
      {intro && <p className="mt-5 text-lg text-neutral-600">{intro}</p>}
    </div>
  );
}
