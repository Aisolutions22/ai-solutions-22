import type { CSSProperties } from "react";
import { Inbox, BrainCircuit, Database, BellRing, ChartColumn, Check } from "lucide-react";
import { InsetPanel } from "./InsetPanel";
import { useDict } from "@/lib/i18n";

// The hero's visual: an example n8n workflow whose steps light up in turn, from
// a new request to the management dashboard, so a visitor sees what we build in
// a few seconds. It is an illustration and its caption says so: no client's
// name, system or figures (DESIGN.md, real content only), and not the personal
// site's scene of a WhatsApp agent answering a pharmacy (P59, item 7). Every
// word is real HTML for search engines and AI tools. The motion lives in
// styles.css (hw-*) and stops under prefers-reduced-motion, where every step
// shows as done. Industry pages pass their own steps (IndustryPage.tsx).
const ICONS = [Inbox, BrainCircuit, Database, BellRing, ChartColumn];

type Flow = { status: string; title: string; steps: { title: string; tag: string }[]; caption: string };

export function HeroWorkflow({ flow }: { flow?: Flow } = {}) {
  const homeFlow = useDict().hero.flow;
  const f = flow ?? homeFlow;
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      <InsetPanel contentClassName="p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-panel-foreground/80">
              n8n
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-panel-foreground/80">
              <span className="hw-pulse h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {f.status}
            </span>
          </div>
        </div>

        <p className="mt-5 font-display text-lg font-bold text-panel-foreground">{f.title}</p>

        <ol className="relative mt-3">
          <span aria-hidden="true" className="absolute top-[30px] bottom-[30px] start-5 w-px bg-white/10" />
          {f.steps.map((s, i) => {
            const Icon = ICONS[i] ?? Check;
            return (
              <li
                key={s.title}
                className="relative flex items-center gap-4 py-2.5"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="hw-node relative grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-snug text-panel-foreground">
                    {s.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] text-panel-foreground/75">{s.tag}</span>
                </span>
                <span
                  className="hw-check grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"
                  aria-hidden="true"
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>
              </li>
            );
          })}
        </ol>

        <figcaption className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-panel-foreground/75">
          {f.caption}
        </figcaption>
      </InsetPanel>
    </figure>
  );
}
