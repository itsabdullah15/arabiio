"use client";

import Swap from "./Swap";

// A button that opens the Start a project sheet from anywhere on the page.
export default function OpenProject({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-project"))} className={className}>
      <Swap>{children}</Swap>
    </button>
  );
}
