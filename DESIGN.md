# DESIGN.md: AI Solutions Egypt (aisolutions-egypt.com)

Approved direction, 25 December 2026 (Mohamed Ali Hafez, step 16 in file 02).
Source: the share images in `public/og/` and the home-page preview made on a
local copy of this code (light and dark, desktop and phone). Applies to every
page, Arabic (RTL, the main language) and English.

## 1. Principles

1. **One continuous surface.** A page never jumps from a flat light band to a
   flat dark band. Dark areas are inset panels with rounded corners that sit
   on the same page background.
2. **The light comes from the logo.** One ambient layer behind all content:
   orange light (main), blue light (secondary) and a 34px dot grid.
3. **Two themes, one identity.** Warm light (sand) and dark (charcoal). Same
   accents, same layout, same components; only the surface tokens change.
4. **Real content only.** No number, client, logo, review or testimonial that
   is not decided in file 02.
5. **Arabic first.** RTL layout and Arabic type rules; English mirrors it.

## 2. Colour tokens

CSS variables in `src/styles.css`, used through Tailwind names
(`bg-background`, `text-accent` and so on), never as raw values in components.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--background` | `#f5efe6` | `#14181c` | The one page surface (painted by `body`) |
| `--foreground` | `#14181c` | `#f5f4f1` | Text, icon tiles |
| `--muted-foreground` | `#655d53` | `#a3a29d` | Secondary text |
| `--card` | `#fbf8f2` | `#1a1f25` | Cards (services, case studies) |
| `--border` | `#e3d8c8` | `#2a2f35` | Hairlines, card borders |
| `--panel` | `#14181c` | `#1a1f25` | Inset dark panels |
| `--panel-foreground` | `#f5f4f1` | `#f5f4f1` | Text on panels |
| `--accent` | `#e8590c` | `#ff6b1a` | Primary buttons, large accent words, highlights |
| `--accent-foreground` | `#14181c` | `#14181c` | Text on the accent |
| `--accent-ink` (to add) | `#b8430a` | same as `--accent` | Small orange text and links |
| `--brand-blue` | `#1f86ff` | `#3a94ff` | Secondary light only, never text or buttons |
| `--manual` | `#8a7d6c` | `#6b6863` | The "manual" side of the hero signature |
| `--grid-dot` / `--grid-opacity` | `#6f5e48` / `.13` | `#ffffff` / `.07` | Ambient dots |
| `--glow-accent-opacity` | `.26` | `.22` | Orange light |
| `--glow-blue-opacity` | `.15` | `.12` | Blue light |

Contrast (WCAG 2.1; body text needs 4.5:1, large text 3:1):

| Pair | Ratio |
|---|---|
| foreground on background, light / dark | 15.6 / 16.2 |
| muted on background, light / dark | 5.7 / 7.0 |
| muted on card, light / dark | 6.1 / 6.5 |
| text on accent (charcoal), light / dark | 5.0 / 6.3 (white on orange was 3.6) |
| accent on background, light | 3.1: large text only |
| accent-ink on background, light | 4.8 |
| accent on background, dark | 6.3 |

Rules: orange text under 24px (or under 18.7px bold) on a light surface uses
`--accent-ink`. Blue appears only as light. No other hues, no purple, no
gradient text.

## 3. Ambient layer

- `AmbientBackground`: fixed, behind all content, `aria-hidden`, no pointer
  events.
- Page wrappers and sections have **no opaque background**; `body` paints
  `--background`. An opaque wrapper hides the whole layer (that is why the
  site looked flat before 25 December).
- Orange light: top, inline-end side (left in Arabic, right in English),
  420px on phones and 560px from `sm`, blur 110px.
- Blue light: middle, inline-start side, 380px / 480px.
- Dots: 1px radial dots every 34px.
- Slow drift; off under `prefers-reduced-motion`.
- The page wrapper uses `overflow-x: clip` (not `hidden`): light never causes
  sideways scrolling, and the sticky header keeps working.

## 4. Inset panel (any dark block)

- Width of the content container (`max-w-6xl`), 12px from the screen edge on
  phones and 24px from `sm`.
- Radius 28px, 32px from `sm`. Ring 1px white at 5%.
- Shadow `0 40px 90px -50px rgba(20, 24, 28, 0.6)`. The only shadow on panels.
- Inside: white dots at 9%, faded away from the lit corner (mask mirrored by
  `dir`); orange light at the inline-end top (45%) and blue light at the
  inline-start bottom (25%).
- Outside: the same two lights behind the panel's corners at the ambient
  opacities, so the light spills onto the page.
- Used for: Process, the contact card, the About next-step card and any future
  highlight block.

## 5. Typography

| Use | Font | Notes |
|---|---|---|
| Arabic headings | Almarai 800 (h1), 700 (h2, h3) | |
| Arabic body | IBM Plex Sans Arabic 400 to 600 | Line height 1.75 |
| English | Inter 400 to 800 | Line height 1.6 |
| Numbers and Latin labels | IBM Plex Mono 400 to 600 | Never for Arabic text |

Scale: h1 36px phone / 60px desktop, line height 1.15 / 1.08; h2 30 / 36;
h3 18 / 20; body 16 to 18; small 14; Latin label 10 to 11px mono, uppercase,
wide tracking. Arabic text never gets uppercase or letter spacing (it breaks
the joining of letters). Digits stay Western, as on the rest of the site.

## 6. Layout and spacing

- Container `max-w-6xl` (1152px), padding 20px phone / 32px from `sm`.
- Open sections `py-20` / `py-28`. Inset panels add 24px / 40px around them.
- Tailwind's 4px scale only.

## 7. Shape and depth

Buttons and badges: pill. Cards: 16px. Icon tiles: 12px. Inset panels: 28 to
32px. Cards have a border and no shadow, with an orange shadow on hover only.

## 8. Components

- **Header:** sticky. Clear, with no border, at the top of the page; after
  8px of scroll, background at 75% with a 12px blur and a hairline border.
  Frosted while the phone menu is open.
- **Primary button:** accent background, charcoal text, pill, 48px high,
  semibold. Hover 90% opacity. Focus: visible 2px accent ring with offset.
  Disabled: 50% opacity, no pointer.
- **Secondary button:** clear, 1px border, foreground text; accent border on
  hover.
- **Link with arrow:** `--accent-ink` on light, `--accent` on dark,
  semibold. Arrows point in the reading direction: left in Arabic, right in
  English (English pages still use the left arrow: to fix).
- **Card:** `--card`, 1px `--border`, 16px radius, lifts 4px on hover.
- **Numbers row:** under the hero, a hairline across the container, then the
  mono numbers, as on the share image. Only the decided numbers: 32+ projects,
  10+ industries, 7 countries (exactly seven, no plus, P69), 2h reply (P40, step 4).
- **Footer:** clear background (the ambient layer shows), top hairline.
- **Lovable Expert badge (P62, P70):** the official short files only, light file on light and
  dark file on dark, never recoloured, cropped, animated or redrawn, no text beside it that
  suggests Lovable sponsors our work, and it links to our partner directory page. Header:
  36px on tablets, 44px from 1152px, hidden from 1024 to 1151px where the full menu needs the
  room. Phones: 48px under the hero buttons and 44px in the menu. Footer: 72px. It comes off
  if the certification (to 24 December 2027) is not renewed.

## 9. Images and icons

- Icons: `lucide-react`, stroke 1.75, in 48px tiles. No emoji as icons.
- Logo: `header-logo-light` on light, `header-logo-dark` on dark. Never
  recoloured or redrawn.
- Share images: `/og/ai-solutions-egypt-v2-ar.jpg` and `-v2-en.jpg`, 1200x630 (v2 shows 7 countries).
  A new image gets a new file name (platforms cache by URL).
- Project images: real screenshots of delivered work, with the client's
  approval (P47). No stock photos of people or robots.
- The home hero must not reuse the personal site's scene of a WhatsApp agent
  answering a pharmacy at night (P59, item 7).

## 10. Motion

Sections fade in and rise 20px (550ms) on scroll, once their top is 15% above the bottom of
the screen, whatever their height (a share-of-block rule never fires for a block taller than
the screen ÷ 0.15). The ambient layer drifts slowly. Everything stops under
`prefers-reduced-motion`, so tests also run with motion on.

## 11. Do not

- Full-width bands with a different background colour.
- Opaque backgrounds on page wrappers or sections.
- Gradient text, glass cards, purple or blue gradients as decoration, emoji
  icons, three identical cards as the only layout.
- The mono font or letter spacing on Arabic text.
- Numbers, clients or logos that are not decided in file 02.

## 12. Rollout

One commit per stage, each explained and approved before it is made, built and
tested in both themes and both languages, on a phone and a desktop:

1. Tokens and a visible ambient layer: `src/styles.css`, `AmbientBackground`,
   no opaque wrapper on any page, `overflow-x: clip`.
2. Header clear at the top of the page.
3. Inset panels: Process, the contact card, the About next-step card.
4. Numbers row under the hero.
5. `--accent-ink` for small orange text, and arrows that follow the reading
   direction.
6. Every other page (services, case studies, About, privacy, 404) checked in
   both themes, with screenshots.
