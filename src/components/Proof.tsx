import { useDict } from "@/lib/i18n";

// The final figures are rendered as plain text in the server HTML, so search
// engines and AI tools always read the real numbers (decision P22 in the
// project log). There is intentionally no count-up animation: a counter that
// starts at 0 was being read by crawlers as "+0", and a crawler that runs
// JavaScript can capture a number mid-count. Each value is a single string so
// the HTML has no split text nodes (e.g. "+" and "32" read as "+ 32").
// The section still fades in through the <Reveal> wrapper on the home page.
const stats = ["+32", "+10", "+7", "2h"];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center md:text-start">
      <div className="font-mono text-3xl sm:text-4xl font-medium text-foreground tabular-nums">
        {value}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

export function Proof() {
  const d = useDict();

  return (
    // Under the hero, like the share image: a hairline across the content
    // width, then the numbers (DESIGN.md, section 8). No full-width band.
    <section aria-label={d.proof.aria}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
       <div className="border-t border-border pt-10 pb-2 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4">
        {stats.map((value, i) => (
          <Stat key={i} value={value} label={d.proof.items[i].label} />
        ))}
       </div>
      </div>
    </section>
  );
}
