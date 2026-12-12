import Image from "next/image";
import { people } from "@/lib/team";

// An overlapping row of real team photos. Each one lifts when pointed at.
export default function TeamFaces({ count = 9 }: { count?: number }) {
  const shown = people.slice(0, count);
  return (
    <ul className="flex flex-wrap items-center">
      {shown.map((p, i) => (
        <li key={p.name} className="-me-4 transition-transform duration-300 hover:z-10 hover:-translate-y-3 hover:scale-110 sm:-me-5" style={{ zIndex: shown.length - i }}>
          <Image src={p.photo} alt={p.name} width={96} height={120} sizes="96px" className="h-20 w-20 rounded-full border-4 border-ink object-cover grayscale transition-[filter] duration-300 hover:grayscale-0 sm:h-24 sm:w-24" />
        </li>
      ))}
      <li className="ms-9 flex h-20 w-20 items-center justify-center rounded-full bg-accent text-lg font-bold text-ink sm:h-24 sm:w-24">+{people.length - shown.length}</li>
    </ul>
  );
}
