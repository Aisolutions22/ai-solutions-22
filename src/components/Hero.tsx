import { HeroNetwork } from "./SignatureDivider";
import { LovableBadge } from "./LovableBadge";
import { DirArrow } from "./DirArrow";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";

export function Hero() {
  const d = useDict();
  const locale = useLocale();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1.5 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {d.hero.badge}
        </div>

        <h1 className="mt-6 font-display font-extrabold text-foreground text-[2.25rem] leading-[1.15] sm:text-6xl sm:leading-[1.08] max-w-4xl">
          {d.hero.title1}
          <span className="text-accent">{d.hero.titleAccent}</span>
          {d.hero.title2}
        </h1>

        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          {d.hero.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsappLink(d.contact.waBook)}
            target="_blank" rel="noopener noreferrer"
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
        {/* Phones have no room for the badge in the top bar, so it shows here on the first screen. */}
        <LovableBadge className="mt-6 block h-12 w-fit md:hidden" />

        <div className="mt-16">
          <HeroNetwork />
          <div className="mt-3 flex justify-between max-w-lg mx-auto text-[11px] font-mono uppercase tracking-widest">
            <span className="text-manual">{d.hero.manual}</span>
            <span className="text-accent-ink">{d.hero.automated}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
