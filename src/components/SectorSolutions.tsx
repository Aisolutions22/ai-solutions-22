import { Pill, HardHat, GraduationCap, Check, type LucideIcon } from "lucide-react";
import { InsetPanel } from "./InsetPanel";
import { DirArrow } from "./DirArrow";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";

// Home: the three sectors we specialise in (P09, P36), right after the proof,
// so a visitor finds their own industry before the services. The healthcare
// card leads (the founder's 13+ years in pharma sales and distribution, and
// the plan's most important page, /industries/pharmaceutical-distribution).
// Construction shows no project, as decided in P31, until there is one.
// Texts for the use cases are the About page's approved texts.
type SideCard = {
  key: string;
  Icon: LucideIcon;
  data: { title: string; desc: string; work?: { label: string; href: string } };
};

export function SectorSolutions() {
  const d = useDict();
  const locale = useLocale();
  const s = d.sectorsHome;
  return (
    <section id="sectors" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">{s.section}</div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">{s.h2}</h2>
          <p className="mt-4 text-muted-foreground">{s.desc}</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:grid-rows-2">
          {/* Healthcare: the lead sector, as an inset panel across both rows. */}
          <InsetPanel className="lg:row-span-2" contentClassName="p-6 sm:p-8 h-full flex flex-col">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.07] ring-1 ring-white/10 text-accent">
                <Pill size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold text-panel-foreground">{s.medical.title}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={s.medical.segmentsLabel}>
              {s.medical.segments.map((x) => (
                <li key={x} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs text-panel-foreground/85">
                  {x}
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3">
              {s.medical.uses.map((u) => (
                <li key={u} className="flex items-start gap-3 text-[15px] leading-relaxed text-panel-foreground/90">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {u}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-panel-foreground/75">{s.medical.proof}</p>

            <div className="mt-auto pt-6">
              <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm text-panel-foreground/75">
                  {s.medical.workLabel}{" "}
                  <a href="https://inspire-ai-digital-transformation.lovable.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-panel-foreground underline-offset-4 hover:underline">
                    Inspire Pharma
                  </a>
                  {s.listSep}
                  <a href={localizeHref("/case-studies/dental-clinic-automation", locale)} className="font-semibold text-panel-foreground underline-offset-4 hover:underline">
                    {s.medical.dentalCase}
                  </a>
                </div>
                <a
                  href={localizeHref("/industries/pharmaceutical-distribution", locale)}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition"
                >
                  {s.medical.cta}
                  <DirArrow size={16} />
                </a>
              </div>
            </div>
          </InsetPanel>

          {/* Construction and training: light cards beside it. */}
          {(
            [
              { key: "construction", Icon: HardHat, data: s.construction },
              { key: "training", Icon: GraduationCap, data: s.training },
            ] as SideCard[]
          ).map(({ key, Icon, data }) => (
            <div key={key} className="rounded-2xl border border-border bg-card p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-foreground text-background">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-foreground">{data.title}</h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{data.desc}</p>
              <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
                {data.work ? (
                  <span className="text-muted-foreground">
                    {s.workLabelShort}{" "}
                    <a href={localizeHref(data.work.href, locale)} className="font-semibold text-foreground underline-offset-4 hover:underline">
                      {data.work.label}
                    </a>
                  </span>
                ) : (
                  <span />
                )}
                <a
                  href={whatsappLink(d.contact.waDemo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-accent-ink hover:underline underline-offset-4"
                >
                  {d.hero.ctaBook}
                  <DirArrow size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
