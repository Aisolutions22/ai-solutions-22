import { SignatureDivider } from "./SignatureDivider";
import { InsetPanel } from "./InsetPanel";
import { useDict } from "@/lib/i18n";

export function Process() {
  const d = useDict();
  return (
    <section id="process" className="px-3 sm:px-6 py-6 sm:py-10">
      <InsetPanel className="mx-auto max-w-6xl" contentClassName="px-6 sm:px-12 py-16 sm:py-20">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-panel-foreground/60 uppercase tracking-widest">
            {d.process.section}
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-panel-foreground">
            {d.process.h2}
          </h2>
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {d.process.steps.map((s, i) => (
            <li key={i} className="relative">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-medium text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-panel-foreground/15" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-xl text-panel-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-panel-foreground/65 leading-relaxed">
                {s.desc}
              </p>
              {i < d.process.steps.length - 1 && (
                <span className="hidden lg:block absolute top-4 -left-3 h-2 w-2 rounded-full bg-panel-foreground/20" />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-20 opacity-90">
          <SignatureDivider />
        </div>
      </InsetPanel>
    </section>
  );
}
