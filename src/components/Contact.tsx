import { Mail, MessageCircle, Linkedin } from "lucide-react";
import { DirArrow } from "./DirArrow";
import { InsetPanel } from "./InsetPanel";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_URL, LINKEDIN_URL, whatsappLink } from "@/lib/contact";

export function Contact() {
  const d = useDict();
  const locale = useLocale();
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="kicker text-xs text-muted-foreground">
              {d.contact.section}
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              {d.contact.h2}
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              {d.contact.desc}
            </p>
            <a
              href={localizeHref("/about", locale)}
              className="mt-6 inline-flex items-center gap-2 text-accent-ink font-semibold hover:opacity-80"
            >
              {d.contact.aboutLink}
              <DirArrow size={16} />
            </a>

            <div className="mt-10 space-y-3">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 group">
                <span className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:border-foreground/50 transition">
                  <Mail size={16} />
                </span>
                <span className="text-foreground font-mono text-sm">{CONTACT_EMAIL}</span>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <span className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:border-foreground/50 transition">
                  <MessageCircle size={16} />
                </span>
                <span className="text-foreground text-sm">{d.contact.whatsapp}</span>
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <span className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:border-foreground/50 transition">
                  <Linkedin size={16} />
                </span>
                <span className="text-foreground text-sm">{d.contact.linkedin}</span>
              </a>
            </div>
          </div>

          <InsetPanel radius="rounded-3xl" contentClassName="p-8 sm:p-12">
            <div>
              <div className="kicker text-xs text-panel-foreground/60">
                {d.contact.cardSection}
              </div>
              <h3 className="mt-3 font-display font-bold text-3xl sm:text-4xl leading-tight">
                {d.contact.cardH3}
              </h3>
              <p className="mt-4 text-panel-foreground/70 leading-relaxed">{d.contact.cardDesc}</p>
              <a
                href={whatsappLink(d.contact.waDemo)}
                target="_blank" rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition"
              >
                {d.contact.cardCta}
                <DirArrow size={18} />
              </a>
              <div className="mt-8 pt-6 border-t border-panel-foreground/10 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-6 text-xs text-panel-foreground/75">
                <span>{d.contact.cardFoot1}</span>
                <span aria-hidden="true" className="hidden sm:inline">•</span>
                <span>{d.contact.cardFoot2}</span>
              </div>
            </div>
          </InsetPanel>
        </div>
      </div>
    </section>
  );
}
