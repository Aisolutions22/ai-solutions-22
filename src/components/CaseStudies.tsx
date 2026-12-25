import { ArrowUpLeft } from "lucide-react";
import { DirArrow } from "./DirArrow";
import { SignatureDivider } from "./SignatureDivider";
import { getCases } from "@/lib/content";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";

export function CaseStudies() {
  const d = useDict();
  const locale = useLocale();
  const preview = getCases(locale).slice(0, 3);

  return (
    <section id="cases" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            {d.cases.section}
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">{d.cases.h2}</h2>
          <p className="mt-4 text-muted-foreground">{d.cases.desc}</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {preview.map((c) => (
            <a
              key={c.id}
              href={localizeHref(`/case-studies/${c.id}`, locale)}
              className="group text-start rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_30px_-12px_rgba(232,89,12,0.25)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {c.sector}
                </span>
                <ArrowUpLeft size={18} className="text-muted-foreground group-hover:text-accent transition-colors ltr:-scale-x-100" />
              </div>
              <h3 className="mt-6 font-display font-semibold text-lg text-foreground leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">{c.summary}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {c.stack.map((t) => (
                  <span key={t} className="font-mono text-[10px] px-2 py-1 rounded-md bg-foreground/5 text-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={localizeHref("/case-studies", locale)}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-border text-foreground font-semibold hover:border-accent hover:text-accent-ink transition"
          >
            {d.cases.viewAll}
            <DirArrow size={16} />
          </a>
        </div>

        <div className="mt-20">
          <SignatureDivider />
        </div>
      </div>
    </section>
  );
}
