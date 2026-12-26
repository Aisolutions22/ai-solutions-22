import { BadgeCheck } from "lucide-react";
import { DirArrow } from "./DirArrow";
import { LovableBadge } from "./LovableBadge";
import { useDict, useLocale, localizeHref } from "@/lib/i18n";
import { LOVABLE_CREDENTIAL } from "@/lib/lovable";

// The proof under the web-development page heading (P70): the official badge, the
// certification in words, the year's rank, and a way to the projects on the home page.
export function LovableStrip() {
  const d = useDict();
  const locale = useLocale();
  const t = d.lovable;
  return (
    <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:gap-6">
      <LovableBadge className="block h-12 w-fit shrink-0" />
      <div className="min-w-0">
        <p dir="ltr" className="inline-flex flex-wrap items-center gap-x-2 text-sm font-semibold text-foreground">
          <BadgeCheck size={16} className="text-accent-ink" aria-hidden="true" />
          {LOVABLE_CREDENTIAL}
        </p>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{t.rankOf}</p>
        <a
          href={localizeHref("/#lovable", locale)}
          className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:opacity-80"
        >
          {t.stripLink}
          <DirArrow size={14} />
        </a>
      </div>
    </div>
  );
}
