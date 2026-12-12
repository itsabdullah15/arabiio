import ProjectForm, { type ProjectCopy } from "./ProjectForm";

// The big tilted yellow card with the stacked cards behind it. Used in the popup and on the Contact page.
export default function ProjectCard({ as: H = "h2", title, text, copy, services, chips }: { as?: "h1" | "h2"; title: string; text: string; copy: ProjectCopy; services: string[]; chips?: string[] }) {
  return (
    <div className="relative">
      <div aria-hidden className="proj-card proj-c1 absolute inset-0 bg-white" />
      <div aria-hidden className="proj-card proj-c2 absolute inset-0 bg-[#e8e3d6]" />
      <div className="proj-card proj-main relative bg-accent px-6 py-12 sm:px-12 sm:py-16">
        <div className="flex items-center justify-between gap-6">
          <H className="proj-title text-5xl font-bold uppercase leading-[0.95] text-ink sm:text-7xl lg:text-8xl" aria-label={title}>
            {title.split(" ").map((w, i) => (
              <span key={i} aria-hidden className="pt-mask">
                <span className="pt-word" style={{ animationDelay: `${0.35 + i * 0.12}s` }}>{w}&nbsp;</span>
              </span>
            ))}
          </H>
          <span aria-hidden className="proj-badge hidden h-20 w-20 shrink-0 items-center justify-center rounded-full bg-ink text-3xl text-accent sm:flex lg:h-28 lg:w-28 lg:text-5xl">↘</span>
        </div>
        <p className="mt-6 max-w-xl text-lg font-medium text-ink">{text}</p>
        <div className="mt-10">
          <ProjectForm copy={copy} services={services} />
        </div>
        {chips && (
          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-bold text-ink">
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-2"><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-ink" />{c}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
