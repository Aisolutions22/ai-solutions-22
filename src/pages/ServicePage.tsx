import { Workflow, Bot, LayoutDashboard, Globe, ChevronDown } from "lucide-react";
import { DirArrow } from "@/components/DirArrow";
import { Navbar } from "@/components/Navbar";
import { InsetPanel } from "@/components/InsetPanel";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { getServiceBySlug, getCases, type ServiceIcon } from "@/lib/content";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";
import { LovableStrip } from "@/components/LovableStrip";

const iconMap: Record<ServiceIcon, typeof Workflow> = {
  Workflow, Bot, LayoutDashboard, Globe,
};

export function ServicePage({ slug }: { slug: string }) {
  const d = useDict();
  const locale = useLocale();
  const service = getServiceBySlug(slug, locale)!;
  const Icon = iconMap[service.icon];
  const related = getCases(locale).filter((c) => c.stack.includes(service.relatedTag)).slice(0, 3);

  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <AmbientBackground />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <a href={localizeHref("/services", locale)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent-ink transition">
          <DirArrow to="back" size={14} />
          {d.servicePage.back}
        </a>

        <div className="mt-8 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-foreground text-background grid place-items-center">
            <Icon size={22} strokeWidth={1.75} />
          </div>
          {service.heroTag ? (
            // A phrase in Arabic: the site's own font, no letter spacing.
            <div className="text-sm font-semibold text-accent-ink">{service.heroTag}</div>
          ) : (
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">{service.tag}</div>
          )}
        </div>

        <h1 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-foreground leading-tight">{service.heroTitle}</h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{service.heroDesc}</p>
        {slug === "web-development" && <LovableStrip />}

        <section className="mt-14">
          <h2 className="kicker text-[10px] text-muted-foreground">{d.servicePage.audienceSection}</h2>
          <ul className="mt-4 space-y-3">
            {service.audience.map((a) => (
              <li key={a} className="flex items-start gap-3 rounded-xl bg-foreground/[0.03] p-4">
                <div className="h-2 w-2 mt-2 rounded-full bg-accent shrink-0" />
                <p className="text-sm text-foreground leading-relaxed">{a}</p>
              </li>
            ))}
          </ul>
          {/* The pharmaceutical distribution page is built on these three services. */}
          {slug !== "web-development" && (
            <a href={localizeHref("/industries/pharmaceutical-distribution", locale)} className="mt-5 inline-flex items-center gap-2 text-sm text-accent-ink font-semibold hover:opacity-80">
              {d.sectorsHome.medical.cta}
              <DirArrow size={14} />
            </a>
          )}
        </section>

        <section className="mt-14">
          <h2 className="kicker text-[10px] text-muted-foreground">{d.servicePage.processSection}</h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2">
            {service.process.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-border bg-card p-5">
                <div className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 font-display font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="kicker text-[10px] text-muted-foreground">{d.servicePage.faqSection}</h2>
          {/* Native <details> keeps every answer in the server HTML, so search
              engines and AI tools read the answers, not only the questions
              (step 8.2). The Radix accordion only rendered an answer after a click. */}
          <div className="mt-4">
            {service.faq.map((f) => (
              <details key={f.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-sm font-medium text-foreground hover:underline [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-4 text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                  {f.link && (
                    <>
                      {" "}
                      <a href={f.link.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-ink underline-offset-4 hover:underline">
                        {f.link.label}
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="kicker text-[10px] text-muted-foreground">{d.servicePage.relatedSection}</h2>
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

        <InsetPanel className="mt-16" radius="rounded-3xl" contentClassName="p-8 sm:p-10 text-center">
        <section>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">{d.servicePage.readyH2}</h2>
          <p className="mt-3 text-panel-foreground/70 text-sm sm:text-base">{slug === "web-development" ? d.servicePage.readyDescApp : d.servicePage.readyDesc}</p>
          <a href={whatsappLink(d.contact.waDemoService(service.title))} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center h-11 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition">
            {d.servicePage.readyCta}
          </a>
        </section>
        </InsetPanel>
      </main>
      <Footer />
    </div>
  );
}

export function ServiceNotFoundPage() {
  const d = useDict();
  const locale = useLocale();
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">{d.servicePage.notFoundH1}</h1>
        <p className="mt-3 text-muted-foreground">{d.servicePage.notFoundDesc}</p>
        <a href={localizeHref("/services", locale)} className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-accent text-accent-foreground font-semibold">
          {d.servicePage.back}
        </a>
      </main>
      <Footer />
    </div>
  );
}
