import { Mail, MessageCircle, Linkedin, Facebook, Instagram, Youtube } from "lucide-react";
import { LovableBadge } from "./LovableBadge";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import {
  CONTACT_EMAIL,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  LINKEDIN_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
  FOUNDER_PAGE,
} from "@/lib/contact";

// One footer for every page (decision P33): company name, direct contact,
// the company's social pages and the founder's site. Before this, contact details
// existed only on the home page.
export function Footer() {
  const d = useDict();
  const locale = useLocale();
  const social = [
    { href: LINKEDIN_URL, label: "LinkedIn", Icon: Linkedin },
    { href: FACEBOOK_URL, label: "Facebook", Icon: Facebook },
    { href: INSTAGRAM_URL, label: "Instagram", Icon: Instagram },
    { href: YOUTUBE_URL, label: "YouTube", Icon: Youtube },
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 text-sm">
        <div>
          <div className="font-display font-bold text-lg text-foreground">AI Solutions Egypt</div>
          <p className="mt-3 text-muted-foreground leading-relaxed">{d.footer.tagline}</p>
          <a
            href={FOUNDER_PAGE[locale]}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-block text-accent-ink font-semibold hover:opacity-80"
          >
            {d.about.founderCta}
          </a>
          <LovableBadge className="mt-6 block h-[72px] w-fit" />
        </div>

        <div>
          <div className="kicker text-[11px] text-muted-foreground">
            {d.footer.contactTitle}
          </div>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground hover:text-accent-ink transition-colors"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{d.footer.whatsapp}</span>
                <span dir="ltr" className="font-mono text-muted-foreground">
                  {WHATSAPP_DISPLAY}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-foreground hover:text-accent-ink transition-colors"
              >
                <Mail size={16} aria-hidden="true" />
                <span dir="ltr" className="font-mono">
                  {CONTACT_EMAIL}
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="kicker text-[11px] text-muted-foreground">
            {d.footer.followTitle}
          </div>
          <ul className="mt-4 space-y-3">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-accent-ink transition-colors"
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} AI Solutions Egypt — {d.contact.rights}</span>
          <a href={localizeHref("/privacy", locale)} className="hover:text-accent-ink transition-colors">
            {d.privacy.footerLink}
          </a>
        </div>
      </div>
    </footer>
  );
}
