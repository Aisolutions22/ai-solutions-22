import { Sparkles, FlaskConical } from "lucide-react";
import { DirArrow } from "@/components/DirArrow";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ToolBadgeRow } from "@/components/ToolBadge";
import { getCaseBySlug, getCases } from "@/lib/content";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";

export function CaseStudyPage({ slug }: { slug: string }) {
  const d = useDict();
  const locale = useLocale();
  const study = getCaseBySlug(slug, locale)!;
  const related = getCases(locale).filter((c) => c.id !== study.id).slice(0, 2);

  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <AmbientBackground />
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <a href={localizeHref("/case-studies", locale)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent-ink transition">
          <DirArrow to="back" size={14} />
          {d.caseStudyPage.back}
        </a>

        <div className="mt-8 font-mono text-[11px] uppercase tracking-widest text-accent-ink">{study.sector}</div>

        {study.featured &&
          (study.featured.url ? (
            <a
              href={study.featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-[11px] font-mono uppercase tracking-widest hover:opacity-90"
            >
              <Sparkles size={12} />
              {study.featured.label}
            </a>
          ) : (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-[11px] font-mono uppercase tracking-widest">
              <Sparkles size={12} />
              {study.featured.label}
            </div>
          ))}
        {study.isDemo && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/10 text-muted-foreground px-3 py-1 text-[11px] font-mono uppercase tracking-widest">
            <FlaskConical size={12} />
            {d.caseStudyPage.demoBadge}
          </div>
        )}

        <h1 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-foreground leading-tight">{study.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{study.summary}</p>

        <div className="mt-5">
          <ToolBadgeRow tools={study.tools} />
        </div>

        {/* Video, image and workflow diagram appear only when the project has
            real ones (step 8.3). Empty "coming soon" boxes and a generic diagram
            repeated on every project were removed. */}
        {study.videoUrl && (
          <div className="mt-10 aspect-video rounded-xl bg-panel overflow-hidden">
            <video src={study.videoUrl} controls className="w-full h-full object-cover" />
          </div>
        )}

        {/* Challenge */}
        {study.challenge && (
          <section className="mt-12">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{d.caseStudyPage.challengeSection}</div>
            <p className="mt-3 text-foreground leading-relaxed">{study.challenge}</p>
          </section>
        )}

        {/* Solution */}
        {study.solutionSteps && study.solutionSteps.length > 0 && (
          <section className="mt-10">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{d.caseStudyPage.solutionSection}</div>
            <ol className="mt-4 space-y-3">
              {study.solutionSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <span className="font-mono text-[11px] text-accent-ink shrink-0 mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-foreground leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {study.imageUrl && (
          <section className="mt-10">
            <div className="aspect-video rounded-xl bg-panel overflow-hidden border border-border">
              <img src={study.imageUrl} alt={study.title} className="w-full h-full object-cover" />
            </div>
          </section>
        )}

        {/* Impact */}
        <section className="mt-8 flex items-start gap-3 rounded-xl bg-foreground/[0.03] p-5">
          <div className="h-2 w-2 mt-2 rounded-full bg-accent shrink-0" />
          <p className="text-sm text-foreground leading-relaxed">
            <span className="font-semibold">{d.caseStudyPage.impact}</span>
            {study.impact}
          </p>
        </section>

        {related.length > 0 && (
          <section className="mt-16">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{d.caseStudyPage.other}</div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((c) => (
                <a key={c.id} href={localizeHref(`/case-studies/${c.id}`, locale)} className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{c.sector}</div>
                  <div className="mt-2 font-semibold text-foreground leading-snug">{c.title}</div>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export function CaseStudyNotFoundPage() {
  const d = useDict();
  const locale = useLocale();
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <Navbar />
      <main className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">{d.caseStudyPage.notFoundH1}</h1>
        <p className="mt-3 text-muted-foreground">{d.caseStudyPage.notFoundDesc}</p>
        <a href={localizeHref("/case-studies", locale)} className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-accent text-accent-foreground font-semibold">
          {d.caseStudyPage.back}
        </a>
      </main>
      <Footer />
    </div>
  );
}
