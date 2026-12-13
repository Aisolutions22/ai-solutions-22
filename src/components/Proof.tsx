import { useEffect, useRef, useState } from "react";
import { useDict } from "@/lib/i18n";

// Agreed public figures: 32+ projects, 10+ sectors, 6+ countries, reply within 2 hours.
const targets = [
  { target: 32, prefix: "+", suffix: "" },
  { target: 10, prefix: "+", suffix: "" },
  { target: 6, prefix: "+", suffix: "" },
  { target: 2, prefix: "", suffix: "h" },
];

/**
 * The server HTML always carries the final number (what Google and AI crawlers read).
 * In the browser, if the section is still below the fold after hydration, the number
 * resets to 0 and counts up once the section scrolls into view.
 */
function useCountUp(target: number, phase: "idle" | "armed" | "run") {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (phase === "armed") {
      setValue(0);
      return;
    }
    if (phase !== "run") return;
    const duration = 900;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, target]);
  return value;
}

function Stat({
  target, prefix, suffix, label, phase,
}: { target: number; prefix: string; suffix: string; label: string; phase: "idle" | "armed" | "run" }) {
  const value = useCountUp(target, phase);
  return (
    <div className="text-center md:text-start">
      <div className="font-mono text-3xl sm:text-4xl font-medium text-foreground tabular-nums">
        {prefix}{value}{suffix}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

export function Proof() {
  const d = useDict();
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"idle" | "armed" | "run">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const belowFold = el.getBoundingClientRect().top > window.innerHeight;
    if (prefersReduced || !belowFold) return; // keep the final numbers as rendered
    setPhase("armed");
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setPhase("run"); observer.disconnect(); } },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} aria-label={d.proof.aria} className="border-y border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4">
        {targets.map((s, i) => (
          <Stat key={i} {...s} label={d.proof.items[i].label} phase={phase} />
        ))}
      </div>
    </section>
  );
}
