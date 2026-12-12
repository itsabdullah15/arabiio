// Button label that rolls up to "[Arabiio logo] + You" when the button is hovered. The "+ You" text comes from the --plus-you CSS variable set by the layout (per language).
export default function Swap({ children }: { children: React.ReactNode }) {
  return (
    <span className="swap">
      <span className="swap-a">{children}</span>
      <span className="swap-b" aria-hidden />
    </span>
  );
}
