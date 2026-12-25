// One light layer behind every page (DESIGN.md, section 3): dots, the logo's
// orange at the top on the inline-end side (left in Arabic, right in English)
// and its blue in the middle on the other side. Page wrappers must stay
// transparent, or this layer is hidden.
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 ambient-grid" />
      <div className="absolute -top-36 -end-44 h-[420px] w-[420px] sm:-top-48 sm:-end-32 sm:h-[560px] sm:w-[560px] rounded-full ambient-glow ambient-glow-a" />
      <div className="absolute top-[55%] -start-44 h-[380px] w-[380px] sm:top-[50%] sm:-start-40 sm:h-[480px] sm:w-[480px] rounded-full ambient-glow ambient-glow-b" />
    </div>
  );
}
