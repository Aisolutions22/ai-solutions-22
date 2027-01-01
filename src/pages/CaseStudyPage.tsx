import { Sparkles, FlaskConical } from "lucide-react";
import { DirArrow } from "@/components/DirArrow";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { InsetPanel } from "@/components/InsetPanel";
import { ToolBadgeRow } from "@/components/ToolBadge";
import { getCaseBySlug, getCases } from "@/lib/content";
import { whatsappLink } from "@/lib/contact";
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
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <a href={localizeHref("/case-studies", locale)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent-ink transition">
          <DirArrow to="back" size={14} />
          {d.caseStudyPage.back}
        </a>

        <div className="kicker mt-8 text-[11px] text-accent-ink">{study.sector}</div>

        {study.featured &&
          (study.featured.url ? (
            <a
              href={study.featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="kicker mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-[11px] hover:opacity-90"
            >
              <Sparkles size={12} />
              {study.featured.label}
            </a>
          ) : (
            <div className="kicker mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 text-[11px]">
              <Sparkles size={12} />
              {study.featured.label}
            </div>
          ))}
        {study.isDemo && (
          <div className="kicker mt-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/10 text-muted-foreground px-3 py-1 text-[11px]">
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
            <h2 className="kicker text-[10px] text-muted-foreground">{d.caseStudyPage.challengeSection}</h2>
            <p className="mt-3 text-foreground leading-relaxed">{study.challenge}</p>
          </section>
        )}

        {/* Solution */}
        {study.solutionSteps && study.solutionSteps.length > 0 && (
          <section className="mt-10">
            <h2 className="kicker text-[10px] text-muted-foreground">{d.caseStudyPage.solutionSection}</h2>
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
            <h2 className="kicker text-[10px] text-muted-foreground">{d.caseStudyPage.other}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((c) => (
                <a key={c.id} href={localizeHref(`/case-studies/${c.id}`, locale)} className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent">
                  <div className="kicker text-[10px] text-muted-foreground">{c.sector}</div>
                  <div className="mt-2 font-semibold text-foreground leading-snug">{c.title}</div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* The page ends with the free demo (P10), like the service pages. */}
        <InsetPanel className="mt-16" radius="rounded-3xl" contentClassName="p-8 sm:p-10 text-center">
          <section>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-balance">{d.caseStudyPage.ctaH2}</h2>
            <p className="mt-3 text-panel-foreground/75 text-sm sm:text-base">{study.stack.includes("Lovable") ? d.servicePage.readyDescApp : d.servicePage.readyDesc}</p>
            <a href={whatsappLink(d.contact.waDemoCase(study.title))} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center h-11 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition">
              {d.servicePage.readyCta}
            </a>
          </section>
        </InsetPanel>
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
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-2xl px-5 py-24 text-center">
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
