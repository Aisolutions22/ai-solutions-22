import { LovableBadge } from "./LovableBadge";
import { DirArrow } from "./DirArrow";
import { HeroWorkflow } from "./HeroWorkflow";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";

// First screen: who we work for (the three sectors, P09 and P36), what we build,
// the free demo before any payment (P10), and beside it an example workflow that
// runs in front of the visitor. Text on the reading side, the visual on the
// other; one column below 1024px, text first. text-balance keeps the headline
// in even lines (no word left alone on the last line).
export function Hero() {
  const d = useDict();
  const locale = useLocale();
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-16 lg:pt-20 pb-12 sm:pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <div>
            <ul aria-label={d.hero.sectorsLabel} className="flex flex-wrap gap-2">
              {d.hero.sectors.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border bg-card/60 px-3 py-1 text-xs sm:text-[13px] text-muted-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>

            <h1 className="mt-6 font-display font-extrabold text-foreground text-[2.25rem] leading-[1.2] sm:text-5xl sm:leading-[1.15] text-balance">
              {d.hero.title1}
              <span className="text-accent">{d.hero.titleAccent}</span>
              {d.hero.title2}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              {d.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink(d.contact.waDemo)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition"
              >
                {d.hero.ctaBook}
                <DirArrow size={18} />
              </a>
              <a
                href={localizeHref("/#cases", locale)}
                className="inline-flex items-center h-12 px-6 rounded-full border border-border text-foreground font-semibold hover:border-foreground transition"
              >
                {d.hero.ctaWork}
              </a>
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground text-pretty">{d.hero.offer}</p>

            {/* Phones have no room for the badge in the top bar, so it shows here on the first screen. */}
            <LovableBadge className="mt-6 block h-12 w-fit md:hidden" />
          </div>

          <HeroWorkflow />
        </div>
      </div>
    </section>
  );
}
