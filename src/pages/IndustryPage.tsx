import type { ReactNode } from "react";
import {
  ChevronDown,
  Copy,
  PhoneCall,
  TrendingDown,
  CalendarClock,
  MessageCircle,
  Route as RouteIcon,
  BellRing,
  ChartColumn,
  Pill,
  Plug,
  BadgeCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { InsetPanel } from "@/components/InsetPanel";
import { DirArrow } from "@/components/DirArrow";
import { HeroWorkflow } from "@/components/HeroWorkflow";
import { Reveal } from "@/components/Reveal";
import { getIndustry } from "@/lib/industries";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";

// One page per industry (content in lib/industries.ts). Order follows how a
// buyer decides: the problem in their words, what we build, why us, how it
// starts (the free demo, P10), proof, questions, then one action. Every
// answer is in the server HTML (native <details>), like the service pages.
const PAIN_ICONS = [Copy, PhoneCall, TrendingDown, CalendarClock];
const SOLUTION_ICONS = [MessageCircle, RouteIcon, BellRing, ChartColumn];
const WHY_ICONS = [Pill, Plug, BadgeCheck];

function SectionHead({ label, title, desc }: { label: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="kicker text-xs text-muted-foreground">{label}</div>
      <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function Container({ children, narrow = false }: { children: ReactNode; narrow?: boolean }) {
  return <div className={`mx-auto ${narrow ? "max-w-3xl" : "max-w-6xl"} px-5 sm:px-8`}>{children}</div>;
}

export function IndustryPage({ slug }: { slug: string }) {
  const d = useDict();
  const locale = useLocale();
  const L = d.industryPage;
  const ind = getIndustry(slug, locale)!;
  const wa = whatsappLink(ind.waMessage);

  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <AmbientBackground />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16">
            <nav aria-label={L.breadcrumb} className="text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href={localizeHref("/", locale)} className="hover:text-accent-ink transition-colors">{L.home}</a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href={localizeHref("/#sectors", locale)} className="hover:text-accent-ink transition-colors">{ind.parent}</a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">{ind.name}</li>
              </ol>
            </nav>

            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
              <div>
                <h1 className="font-display font-extrabold text-foreground text-[2rem] leading-[1.25] sm:text-[2.75rem] sm:leading-[1.2] text-balance">
                  {ind.heroTitle}
                </h1>
                <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">{ind.heroDesc}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition"
                  >
                    {L.ctaPrimary}
                    <DirArrow size={18} />
                  </a>
                  <a
                    href="#solutions"
                    className="inline-flex items-center h-12 px-6 rounded-full border border-border text-foreground font-semibold hover:border-foreground transition"
                  >
                    {L.ctaSecondary}
                  </a>
                </div>
                <p className="mt-5 flex max-w-lg items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <Pill size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
                  {ind.proof}
                </p>
              </div>
              <HeroWorkflow flow={ind.flow} />
            </div>
          </div>
        </section>

        <Reveal>
          <section className="py-16 sm:py-24">
            <Container>
              <SectionHead label={L.painsSection} title={ind.painsH2} />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {ind.pains.map((p, i) => {
                  const Icon = PAIN_ICONS[i] ?? Copy;
                  return (
                    <div key={p.title} className="flex gap-4 rounded-2xl border border-border bg-card p-6">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-foreground/[0.05] text-muted-foreground">
                        <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground">{p.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{p.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Container>
          </section>
        </Reveal>

        <Reveal>
          <section id="solutions" className="scroll-mt-24 py-16 sm:py-24">
            <Container>
              <SectionHead label={L.solutionsSection} title={ind.solutionsH2} desc={ind.solutionsDesc} />
              <div className="mt-10 grid gap-5 lg:grid-cols-2">
                {ind.solutions.map((s, i) => {
                  const Icon = SOLUTION_ICONS[i] ?? MessageCircle;
                  return (
                    <article key={s.title} className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-foreground text-background">
                          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-foreground">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>
                      <p className="mt-auto pt-5 font-mono text-[11px] text-muted-foreground">{s.tools}</p>
                    </article>
                  );
                })}
              </div>
            </Container>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-3 sm:px-6">
              <InsetPanel contentClassName="p-8 sm:p-12">
                <div className="kicker text-xs text-panel-foreground/60">{L.whySection}</div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-panel-foreground text-balance">{ind.whyH2}</h2>
                <div className="mt-10 grid gap-8 md:grid-cols-3">
                  {ind.why.map((w, i) => {
                    const Icon = WHY_ICONS[i] ?? BadgeCheck;
                    return (
                      <div key={w.title}>
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.07] ring-1 ring-white/10 text-accent">
                          <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold text-panel-foreground">{w.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-panel-foreground/80">{w.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </InsetPanel>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-16 sm:py-24">
            <Container>
              <SectionHead label={L.stepsSection} title={ind.stepsH2} />
              <ol className="mt-10 grid gap-5 md:grid-cols-3">
                {ind.steps.map((s, i) => (
                  <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
                    <div className="font-mono text-3xl font-medium text-accent-ink">{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="mt-3 font-display text-lg font-bold text-foreground">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>
                  </li>
                ))}
              </ol>
            </Container>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-16 sm:py-24">
            <Container>
              <SectionHead label={L.workSection} title={ind.workH2} />
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {ind.work.map((w) => (
                  <a
                    key={w.name}
                    href={w.external ? w.href : localizeHref(w.href, locale)}
                    target={w.external ? "_blank" : undefined}
                    rel={w.external ? "noopener noreferrer" : undefined}
                    className="flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-accent"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-semibold leading-snug text-foreground">{w.name}</span>
                      <span className="mt-0.5 text-accent-ink"><DirArrow size={16} /></span>
                    </span>
                    <span className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{w.desc}</span>
                  </a>
                ))}
              </div>
            </Container>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-16 sm:py-24">
            <Container narrow>
              <SectionHead label={L.faqSection} title={ind.faqH2} />
              <div className="mt-8">
                {ind.faq.map((f) => (
                  <details key={f.q} className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-start font-medium text-foreground hover:underline [&::-webkit-details-marker]:hidden">
                      <span>{f.q}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-4 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </Container>
          </section>
        </Reveal>

        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-6xl px-3 sm:px-6">
            <InsetPanel contentClassName="p-8 sm:p-12 text-center">
              <h2 className="mx-auto max-w-2xl font-display text-2xl sm:text-3xl font-bold text-panel-foreground text-balance">{ind.ctaH2}</h2>
              <p className="mx-auto mt-3 max-w-xl text-panel-foreground/80">{ind.ctaDesc}</p>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition"
              >
                {L.ctaPrimary}
                <DirArrow size={18} />
              </a>
            </InsetPanel>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function IndustryNotFoundPage() {
  const d = useDict();
  const locale = useLocale();
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">{d.industryPage.notFoundH1}</h1>
        <p className="mt-3 text-muted-foreground">{d.industryPage.notFoundDesc}</p>
        <a
          href={localizeHref("/", locale)}
          className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-accent text-accent-foreground font-semibold"
        >
          {d.industryPage.home}
        </a>
      </main>
      <Footer />
    </div>
  );
}
