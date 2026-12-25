import type { ReactNode } from "react";

// A dark block inside the page (DESIGN.md, section 4): rounded, with dots and
// the logo's orange and blue light inside, and the same light spilling onto
// the page around its corners. Every dark block uses it; a page never has a
// full-width dark band. Padding goes in contentClassName.
export function InsetPanel({
  children,
  className = "",
  contentClassName = "",
  radius = "rounded-[28px] sm:rounded-[32px]",
}: {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  radius?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -end-12 h-64 w-64 sm:h-80 sm:w-80 rounded-full blur-[90px]"
        style={{ background: "var(--accent)", opacity: "var(--glow-accent-opacity)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -start-12 h-56 w-56 sm:h-72 sm:w-72 rounded-full blur-[90px]"
        style={{ background: "var(--brand-blue)", opacity: "var(--glow-blue-opacity)" }}
      />
      <div
        className={`relative overflow-hidden ${radius} bg-panel text-panel-foreground ring-1 ring-white/5 shadow-[0_40px_90px_-50px_rgba(20,24,28,0.6)]`}
      >
        <div aria-hidden="true" className="absolute inset-0 panel-grid" />
        <div
          aria-hidden="true"
          className="absolute -top-32 -end-24 h-80 w-80 sm:h-96 sm:w-96 rounded-full blur-[100px] opacity-45"
          style={{ background: "var(--accent)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -start-28 h-80 w-80 sm:h-96 sm:w-96 rounded-full blur-[110px] opacity-25"
          style={{ background: "var(--brand-blue)" }}
        />
        <div className={`relative ${contentClassName}`}>{children}</div>
      </div>
    </div>
  );
}
