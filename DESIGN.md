# DESIGN.md: AI Solutions Egypt (aisolutions-egypt.com)

Approved direction, 25 December 2026 (Mohamed Ali Hafez, step 16 in file 02).
First screen updated 31 December 2026 (package 1, approved by Mohamed): sectors,
free-demo offer, example workflow card and client names (section 8, Hero).
Sectors section on the home page and the industry page template added the same
day (package 2, approved by Mohamed): section 8, Sectors and Industry page.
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
| `--muted-foreground` | `#5a5249` | `#a3a29d` | Secondary text |
| `--card` | `#fbf8f2` | `#1a1f25` | Cards (services, case studies) |
| `--border` | `#e3d8c8` | `#2a2f35` | Hairlines, card borders |
| `--panel` | `#14181c` | `#1a1f25` | Inset dark panels |
| `--panel-foreground` | `#f5f4f1` | `#f5f4f1` | Text on panels |
| `--accent` | `#e8590c` | `#ff6b1a` | Primary buttons, large accent words, highlights |
| `--accent-foreground` | `#14181c` | `#14181c` | Text on the accent |
| `--accent-ink` | `#963507` | same as `--accent` | Small orange text and links |
| `--brand-blue` | `#1f86ff` | `#3a94ff` | Secondary light only, never text or buttons |
| `--manual` | `#8a7d6c` | `#6b6863` | The grey ("manual") side of the section divider (`SignatureDivider`) |
| `--grid-dot` / `--grid-opacity` | `#6f5e48` / `.13` | `#ffffff` / `.07` | Ambient dots |
| `--glow-accent-opacity` | `.26` | `.22` | Orange light |
| `--glow-blue-opacity` | `.15` | `.12` | Blue light |

Contrast (WCAG 2.1; body text needs 4.5:1, large text 3:1):

| Pair | Ratio |
|---|---|
| foreground on background, light / dark | 15.6 / 16.2 |
| muted on background, light / dark | 6.7 / 7.0 |
| muted on card, light / dark | 7.3 / 6.5 |
| text on accent (charcoal), light / dark | 5.0 / 6.3 (white on orange was 3.6) |
| accent on background, light | 3.1: large text only |
| accent-ink on background, light | 6.5 |
| muted / accent-ink over the orange light at its strongest, light | 5.0 / 4.8 |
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
- Used for: Process, the contact card, the About next-step card, the example
  workflow card, the healthcare card in the home sectors section, and on
  industry pages the "why us" block and the closing call to action. Any future
  highlight block uses it too.

## 5. Typography

| Use | Font | Notes |
|---|---|---|
| Arabic headings | Almarai 800 (h1), 700 (h2, h3) | |
| Arabic body | IBM Plex Sans Arabic 400 to 600 | Line height 1.75 |
| English | Inter 400 to 800 | Line height 1.6 |
| Numbers and Latin labels | IBM Plex Mono 400 to 600 | Never for Arabic text |

Scale: h1 36px phone / 48px from 640px (the home hero shares its row with the
workflow card), line height 1.2 / 1.15, in balanced lines (`text-balance`: no
word left alone on the last line); h2 30 / 36;
h3 18 / 20; body 16 to 18; small 14; Latin label 10 to 11px mono, uppercase,
wide tracking. Arabic text never gets uppercase or letter spacing (it breaks
the joining of letters). Digits stay Western, as on the rest of the site.
Industry pages: h1 32px phone / 44px from 640px, line height 1.25 / 1.2,
balanced lines.

Small labels (section labels, sectors on cards, badges) use the `kicker` class
in `src/styles.css`: the mono label style on English pages; on Arabic pages
the Arabic font, 13px, 600, no letter spacing. Labels that are always Latin
(service tags such as "n8n", tool names) keep the mono font in both languages.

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
  Frosted while the phone menu is open. The language link (EN / AR) uses
  foreground at 80%, not muted: it sits on the orange light and needs 4.5:1.
  The header button says «اطلب ديمو مجاني» / "Get a free demo" (P10) and
  opens WhatsApp with the demo message (`contact.waDemo`).
- **Hero (home, package 1):**
  - Layout: two columns from 1024px, text on the reading side and the
    example workflow card on the other; one column below 1024px, text first.
  - Above the headline, the three sectors as small pills (P09, P36):
    `bg-card/60`, border, muted text.
  - Headline unchanged in wording (it matches the share images), 48px from
    640px, balanced lines. Subtitle names what we connect and where we work.
  - Buttons: the free demo (primary) and «شاهد أعمالنا». Under them, the
    demo terms from P10 in small muted text (`text-pretty`).
  - Phones: the Lovable Expert badge under the demo terms (see badge rule).
  - Example workflow card (`HeroWorkflow`): an inset panel with five steps
    from a new request to the management dashboard. It is an illustration and
    its caption says so: no client name, system or figure, and not the
    personal site's WhatsApp-pharmacy scene (P59). Small texts on the panel
    are at least 75% of the panel foreground (worst case measured over the
    panel's light: 5.0:1 dark, 5.8:1 light).
- **Client logos (home):** directly under the hero, one moving strip (P80),
  the same on the founder's site and You AI. Heading «شركات عملنا معها» /
  "Companies we've worked with" with a 44px pause button.
  - Cards: 248x168, radius 22 (184x132, radius 18 up to 600px), white in both
    themes. Logos keep their own colours: no recolouring, no greyscale.
  - Under each card, as text: the name, then the sector. No links, numbers or
    claims. Only the first copy is read by screen readers.
  - Motion: 5.5s per card, pauses on hover. With reduced motion: one copy,
    scrolled by hand.
  - Only clients decided in file 02. Engosoft stays out (P18), and so does
    Inspire Pharma: it was the founder's employer, not a client. Wirgan is a
    logo only until its launch (P60).
- **AI Stack (home):** one slim moving line between Services and Process (P81),
  76px high (68px on phones) between hairlines: the label "AI Stack", the tool
  logos with their names as text, and a pause button. No cards, no links.
  - Logos keep their own colours; single-colour ones (OpenAI, OpenRouter,
    GitHub) turn white on dark. Lovable is its name only: the badge may not
    be animated or cropped (P62).
  - Tools are never called partners or clients, here or in structured data.
  - Motion: 55s a loop, same pause and reduced-motion rules as the client logos.
- **Sectors (home, package 2):** right after the numbers row, `id="sectors"`
  (the industry pages' breadcrumb points here).
  - Layout: from 1024px a two-column grid with two rows; healthcare, the lead
    sector, is an inset panel across both rows, construction and training are
    light cards beside it. One column below 1024px, healthcare first.
  - Healthcare card: its four segments as pills (white at 7%, text at 85%),
    four uses with small accent check marks, the founder line, "our work"
    links, and the section's one primary button, to the pharmaceutical
    distribution page.
  - Side cards: the About page's approved texts, a work link only where a
    real case exists (training: the Telegram study assistant), and the
    free-demo link. Construction names no project (P31).
- **Industry page (template, package 2):** `/industries/<slug>` and
  `/en/industries/<slug>`, content in `src/lib/industries.ts`, one template
  for every sector. Order, as a buyer decides:
  1. Breadcrumb: home / sector (link to `/#sectors`) / page.
  2. Hero: h1, description, the free-demo button (primary) and «شاهد ما نبنيه»
     (secondary, to the solutions), the founder line; beside it the sector's
     own example workflow card (`HeroWorkflow` with `flow`), labelled as an
     example like the home card.
  3. Where time is lost: 2×2 cards with muted icon tiles.
  4. What we build: 2×2 cards, solid icon tiles in the foreground colour, a
     mono number and a mono line of tools.
  5. Why us: an inset panel, three columns.
  6. How we start: three numbered steps (the free demo, P10; the usual
     duration, P58).
  7. Our work: link cards (an external project opens in a new tab).
  8. Questions: native `<details>`, so every answer is in the server HTML;
     the same texts feed the FAQPage data.
  9. Closing call to action: an inset panel, centred, one demo button.
  Facts on an industry page come from file 02 or from Mohamed in writing; no
  client figure or named client project that is not decided there.
- **One offer (P10):** every call to action, on every page, is «اطلب ديمو مجاني» /
  "Get a free demo" and opens the WhatsApp demo message (`contact.waDemo`). On a
  service page or case study the closing button's message names that service or
  project (`waDemoService`, `waDemoCase`).
  The free demo is one workflow; for work built with Lovable (the web page and
  Lovable case studies) it is a prototype of one screen (`readyDescApp`).
  Service pages and case studies end with it in a centred inset panel.
- **Primary button:** accent background, charcoal text, pill, 48px high,
  semibold. Hover 90% opacity. Focus: visible 2px accent ring with offset.
  Disabled: 50% opacity, no pointer.
- **Secondary button:** clear, 1px border, foreground text; accent border on
  hover.
- **Link with arrow:** `--accent-ink` on light, `--accent` on dark,
  semibold. Arrows point in the reading direction: left in Arabic, right in
  English (English pages still use the left arrow: to fix).
- **Card:** `--card`, 1px `--border`, 16px radius, lifts 4px on hover.
- **Numbers row:** under the client names, a hairline across the container,
  then the mono numbers, as on the share image. Only the decided numbers: 32+ projects,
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
the screen ÷ 0.15). The ambient layer drifts slowly. The workflow card (home
hero and industry pages) lights its steps one after another (7.5s cycle, 0.8s
apart) and the status dot pulses. Everything stops under `prefers-reduced-motion` (the card then shows
every step done), so tests also run with motion on.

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
