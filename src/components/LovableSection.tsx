import { ArrowUpLeft, BadgeCheck } from "lucide-react";
import { DirArrow } from "./DirArrow";
import { InsetPanel } from "./InsetPanel";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { FOUNDER_PAGE, FOUNDER_NAME, FOUNDER_NAME_AR } from "@/lib/contact";
import { LOVABLE_CREDENTIAL, LOVABLE_PROFILE_URL, TOTAL_PROJECTS, lovableProjects } from "@/lib/lovable";

// The two official certification badges, on-dark files because they sit on a dark panel.
const certificates = [
  { file: "lovable-certified-expert-website-builder-2026-on-dark.svg", alt: "Lovable Certified Expert, Website builder 2026", width: 615 },
  { file: "lovable-certified-expert-app-builder-2026-on-dark.svg", alt: "Lovable Certified Expert, App builder 2026", width: 534 },
];

// Lovable on the home page (P70): the certification in words, the year's rank, the badges,
// the projects with their real pictures, and a way to the founder.
export function LovableSection() {
  const d = useDict();
  const locale = useLocale();
  const t = d.lovable;
  // The number shown is counted from the cards, never typed (P69).
  const count = t.count.replace("{n}", String(lovableProjects.length)).replace("{total}", String(TOTAL_PROJECTS));

  return (
    <section id="lovable" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">{t.section}</div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">{t.h2}</h2>
          <p dir="ltr" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
            <BadgeCheck size={18} className="text-accent-ink" aria-hidden="true" />
            {LOVABLE_CREDENTIAL}
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">{t.desc}</p>
          <a
            href={localizeHref("/services/web-development", locale)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:opacity-80"
          >
            {t.serviceLink}
            <DirArrow size={14} />
          </a>
        </div>

        <InsetPanel className="mt-12" radius="rounded-3xl" contentClassName="p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="font-display text-5xl sm:text-6xl font-extrabold text-accent">
                <span dir="ltr">Top 6%</span>
              </div>
              <p className="mt-3 text-panel-foreground/85 leading-relaxed">{t.rankOf}</p>
              <div
                role="img"
                aria-label={t.dots}
                className="mt-6 grid max-w-[340px] grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5"
              >
                {Array.from({ length: 100 }, (_, i) => (
                  <i key={i} className={`block aspect-square rounded-full ${i < 6 ? "bg-accent" : "bg-white/15"}`} />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5 md:items-end">
              <div className="flex flex-wrap gap-3">
                {certificates.map((b) => (
                  <img
                    key={b.file}
                    src={`/images/badges/${b.file}`}
                    alt={b.alt}
                    width={b.width}
                    height={176}
                    loading="lazy"
                    className="h-14 sm:h-16 w-auto"
                  />
                ))}
              </div>
              <a
                href={LOVABLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:opacity-80"
              >
                {t.directory}
                <ArrowUpLeft size={16} className="ltr:-scale-x-100" aria-hidden="true" />
              </a>
            </div>
          </div>
        </InsetPanel>

        <p className="mt-14 text-sm font-semibold text-foreground">{count}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lovableProjects.map((p) => (
            <article key={p.name} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
              <img
                src={p.image}
                alt={`${p.name}: ${p.type[locale]}`}
                width={1200}
                height={750}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover border-b border-border"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className={locale === "ar" ? "text-xs font-semibold text-accent-ink" : "font-mono text-[11px] uppercase tracking-widest text-accent-ink"}>
                  {p.type[locale]}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.text[locale]}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  {p.caseStudy && (
                    <a href={localizeHref(p.caseStudy, locale)} className="text-accent-ink hover:opacity-80">
                      {t.caseStudy}
                    </a>
                  )}
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent-ink hover:opacity-80">
                      {t.visit}
                      <ArrowUpLeft size={14} className="ltr:-scale-x-100" aria-hidden="true" />
                    </a>
                  ) : p.private ? (
                    <span className="font-normal text-muted-foreground">{t.private}</span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
          <div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-8 sm:p-10 md:col-span-2 lg:col-span-2">
            <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">{d.about.founderSection}</div>
            <p className="mt-3 font-display text-2xl sm:text-3xl font-bold text-foreground">{t.founderQ}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {locale === "ar" ? FOUNDER_NAME_AR : FOUNDER_NAME} · {d.about.founderTitle}
            </p>
            <a
              href={FOUNDER_PAGE[locale]}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-ink hover:opacity-80"
            >
              {d.about.founderCta}
              <DirArrow size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
