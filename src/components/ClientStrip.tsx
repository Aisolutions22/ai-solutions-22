import { useState, type CSSProperties } from "react";
import { useDict } from "@/lib/i18n";
import { useStill } from "@/hooks/use-still";
import { MarqueeButton } from "./Marquee";

// The clients' logos right under the hero, in one moving strip (decision P80).
// The same strip runs on the founder's site and on You AI, so the look follows
// the shared spec. Logos keep their own colours on a white card in both themes,
// and the name is real text under each card, so search engines and AI tools
// read it. No links, numbers or claims here. `h` is the logo's height in the
// card, chosen so that no client looks bigger than another.
type Client = {
  id: "hegazy" | "inspire" | "crunchy" | "you-ai" | "eva" | "wirgan";
  name: string;
  w: number;
  ht: number;
  h: number;
  a: string;
  b: string;
};

const CLIENTS: Client[] = [
  { id: "hegazy", name: "Hegazy Group", w: 397, ht: 360, h: 122, a: "#0b1f5c", b: "#2f7de0" },
  { id: "inspire", name: "Inspire Pharma", w: 689, ht: 360, h: 102, a: "#f58220", b: "#a7a8ac" },
  { id: "crunchy", name: "Crunchy", w: 476, ht: 480, h: 140, a: "#14110f", b: "#f39a2b" },
  { id: "you-ai", name: "You AI", w: 308, ht: 340, h: 118, a: "#1b7f82", b: "#7fd0c8" },
  { id: "eva", name: "EVA Fish Company", w: 495, ht: 303, h: 118, a: "#06264f", b: "#1f6fb5" },
  { id: "wirgan", name: "Wirgan Voyage", w: 600, ht: 360, h: 108, a: "#00402d", b: "#b98a3c" },
];

// Four copies, and the track moves by half its width, so the loop has no seam.
const COPIES = [0, 1, 2, 3];
const SECONDS_PER_CARD = 5.5;
const LOOP_SECONDS = (CLIENTS.length * COPIES.length * SECONDS_PER_CARD) / 2;

export function ClientStrip() {
  const d = useDict();
  const [paused, setPaused] = useState(false);
  const still = useStill();

  return (
    <section aria-labelledby="clients-title">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-border pt-6 sm:pt-7 flex items-center justify-between gap-4">
          <h2 id="clients-title" className="font-display text-lg font-bold">
            {d.clients.label}
          </h2>
          <MarqueeButton
            paused={paused}
            onToggle={() => setPaused((p) => !p)}
            labels={d.clients}
            className="border border-foreground/30 transition-colors hover:border-foreground/60"
          />
        </div>
      </div>
      <div
        className="client-run"
        data-paused={paused || undefined}
        {...(still ? { tabIndex: 0, role: "group", "aria-labelledby": "clients-title" } : {})}
      >
        <ul style={{ "--loop": `${LOOP_SECONDS}s` } as CSSProperties}>
          {COPIES.map((copy) =>
            CLIENTS.map((c) => (
              <li
                key={`${copy}-${c.id}`}
                aria-hidden={copy > 0 || undefined}
                style={{ "--h": `${c.h}px`, "--a": c.a, "--b": c.b } as CSSProperties}
              >
                <span className="client-card">
                  <img
                    src={`/images/clients/${c.id}.webp`}
                    alt=""
                    width={c.w}
                    height={c.ht}
                    decoding="async"
                    fetchPriority="low"
                  />
                </span>
                <span
                  lang="en"
                  dir="ltr"
                  className="mt-3 block font-display text-[17px] font-bold leading-snug"
                >
                  {c.name}
                </span>
                <span dir="auto" className="block text-sm text-muted-foreground">
                  {d.clients.sectors[c.id]}
                </span>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
