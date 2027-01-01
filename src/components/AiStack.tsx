import { useState } from "react";
import { useDict } from "@/lib/i18n";
import { useStill } from "@/hooks/use-still";
import { MarqueeButton } from "./Marquee";

// The tools we build with, in one slim moving line between the services and the
// process (decision P81), the same on the founder's site and You AI. These are
// tools, never partners or clients, so they stay out of the structured data.
// Lovable is its name only: the official badge may not be animated or cropped
// (P62), and its logo may not stand alone (P15).
// The logos load with the page, not lazily: lazy loading waits until a logo is
// already on screen, so the moving line showed names without their logos.
type Tool = { id: string; name: string; w?: number; h?: number; mono?: boolean };

const TOOLS: Tool[] = [
  { id: "n8n", name: "n8n", w: 24, h: 24 },
  { id: "openai", name: "OpenAI", w: 24, h: 24, mono: true },
  { id: "whatsapp", name: "WhatsApp", w: 24, h: 24 },
  { id: "claude", name: "Claude", w: 24, h: 24 },
  { id: "supabase", name: "Supabase", w: 109, h: 113 },
  { id: "lovable", name: "Lovable" },
  { id: "gemini", name: "Gemini", w: 24, h: 24 },
  { id: "messenger", name: "Messenger", w: 24, h: 24 },
  { id: "openrouter", name: "OpenRouter", w: 24, h: 24, mono: true },
  { id: "instagram", name: "Instagram", w: 24, h: 24 },
  { id: "github", name: "GitHub", w: 24, h: 24, mono: true },
  { id: "apify", name: "Apify", w: 24, h: 24 },
  { id: "telegram", name: "Telegram", w: 24, h: 24 },
  { id: "cloudflare", name: "Cloudflare", w: 24, h: 24 },
];

export function AiStack() {
  const d = useDict();
  const [paused, setPaused] = useState(false);
  const still = useStill();

  return (
    <section aria-labelledby="stack-title" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="flex h-[68px] items-center gap-2.5 border-y border-border sm:h-[76px] sm:gap-5">
        <h2
          id="stack-title"
          lang="en"
          className="shrink-0 font-display text-base font-bold sm:text-lg"
        >
          AI Stack
        </h2>
        <div
          className="stack-run"
          data-paused={paused || undefined}
          {...(still ? { tabIndex: 0, role: "group", "aria-labelledby": "stack-title" } : {})}
        >
          <ul>
            {[0, 1].map((copy) =>
              TOOLS.map((t) => (
                <li key={`${copy}-${t.id}`} lang="en" aria-hidden={copy > 0 || undefined}>
                  {t.w && (
                    <img
                      src={`/images/stack/${t.id}.svg`}
                      alt=""
                      width={t.w}
                      height={t.h}
                      fetchPriority="low"
                      decoding="async"
                      className={t.mono ? "dark:brightness-0 dark:invert" : undefined}
                    />
                  )}
                  <span>{t.name}</span>
                </li>
              )),
            )}
          </ul>
        </div>
        <MarqueeButton
          paused={paused}
          onToggle={() => setPaused((p) => !p)}
          labels={d.stack}
          className="text-muted-foreground transition-colors hover:text-foreground"
        />
      </div>
    </section>
  );
}
