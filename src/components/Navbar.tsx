import { useState, useEffect } from "react";
import { LovableBadge } from "./LovableBadge";
import { Menu, X, Sun, Moon } from "lucide-react";

import { useRouterState } from "@tanstack/react-router";
import { useLocale, useDict, localizeHref, alternatePath } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";
import headerLogoLight from "@/assets/header-logo-light.png.asset.json";
import headerLogoDark from "@/assets/header-logo-dark.png.asset.json";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const locale = useLocale();
  const d = useDict();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const alt = alternatePath(pathname);
  const other = locale === "ar" ? alt.en : alt.ar;
  const otherLabel = locale === "ar" ? d.langSwitch.toEn : d.langSwitch.toAr;

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Clear over the page's light at the top; frosted once the page moves
  // (DESIGN.md, section 8), so there is no band across the top of the page.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };


  const links = [
    { href: localizeHref("/services", locale), label: d.nav.services },
    { href: localizeHref("/#process", locale), label: d.nav.process },
    { href: localizeHref("/case-studies", locale), label: d.nav.cases },
    { href: localizeHref("/about", locale), label: d.nav.about },
    { href: localizeHref("/#contact", locale), label: d.nav.contact },
  ];

  const logoHref = localizeHref("/#top", locale);
  // The header button carries the free-demo offer (P10), like the hero button.
  const ctaHref = whatsappLink(d.contact.waDemo);

  return (
    <header className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${scrolled || open ? "bg-background/75 backdrop-blur-md border-border/70" : "bg-transparent border-transparent"}`}>
      {/* First stop for keyboard users; hidden until it gets focus. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        {d.nav.skip}
      </a>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-3 min-[1152px]:gap-2.5">
          {/* The badge sits where the row has room: beside the logo on tablets (menu collapsed) and
              from 1152px; between 1024 and 1151px the full menu needs that room (footer has it). */}
          <a
            href={logoHref}
            dir="ltr"
            aria-label="AI Solutions Egypt"
            className="inline-flex shrink-0 items-center"
          >
            <img
              src={headerLogoLight.url}
              alt=""
              aria-hidden="true"
              width={983}
              height={176}
              className="block h-[26px] w-auto min-[380px]:h-[30px] lg:h-[38px] xl:h-[40px] dark:hidden"
            />
            <img
              src={headerLogoDark.url}
              alt=""
              aria-hidden="true"
              width={983}
              height={176}
              className="hidden h-[26px] w-auto min-[380px]:h-[30px] lg:h-[38px] xl:h-[40px] dark:block"
            />
          </a>
          <span aria-hidden="true" className="hidden md:block lg:max-[1152px]:hidden h-7 w-px bg-border" />
          <LovableBadge className="hidden md:block lg:max-[1152px]:hidden h-9 min-[1152px]:h-11" />
        </div>
        <nav className="hidden lg:flex items-center gap-6 min-[1152px]:gap-5 text-sm text-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="whitespace-nowrap hover:text-accent-ink transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={other}
            hrefLang={locale === "ar" ? "en" : "ar"}
            // foreground at 80%, not muted: this 12px label sits on the orange light at the
            // top of the page and needs 4.5:1 (muted gave 3.4 light / 3.2 dark in axe).
            className="h-10 min-w-10 px-2 inline-flex items-center justify-center rounded-full font-mono text-xs text-foreground/80 hover:bg-foreground/5 hover:text-foreground transition-colors"
            aria-label={otherLabel}
          >
            {otherLabel}
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="h-10 w-10 inline-flex items-center justify-center rounded-full text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-colors"
            aria-label={isDark ? d.nav.themeToLight : d.nav.themeToDark}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href={ctaHref}
            target="_blank" rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center whitespace-nowrap h-10 px-5 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition"
          >
            {d.nav.cta}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-foreground/5 transition-colors"
            aria-label={d.nav.menu}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="flex flex-col px-5 py-4 gap-4 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 px-2 -mx-2 rounded-lg hover:bg-foreground/5 active:bg-foreground/10 transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href={ctaHref}
              target="_blank" rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="sm:hidden inline-flex items-center justify-center h-11 px-5 rounded-full bg-accent text-accent-foreground font-semibold"
            >
              {d.nav.cta}
            </a>
            <LovableBadge className="md:hidden self-start h-11" />
          </nav>
        </div>
      )}
    </header>
  );
}
