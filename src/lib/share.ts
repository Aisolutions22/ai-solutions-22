import { SITE_ORIGIN, type Locale } from "@/lib/i18n";

// Link preview for WhatsApp, LinkedIn, Facebook and X (step 11): one image per
// language, 1200x630 JPG under 75 KB, with the logo, the footer line and the
// home-page numbers (32+ projects, 10+ industries, 7 countries, P40, P69).
// Approved by Mohamed on 25 December 2026; v2 (26 December) shows 7 countries without a
// plus, the exact count. A new image gets a new file name,
// because the platforms keep a preview cached by the image URL.
export const SHARE_IMAGE: Record<Locale, { url: string; alt: string; ogLocale: string }> = {
  ar: {
    url: `${SITE_ORIGIN}/og/ai-solutions-egypt-v2-ar.jpg`,
    alt: "AI Solutions Egypt: أنظمة أتمتة ووكلاء ذكاء اصطناعي للشركات في مصر والخليج",
    ogLocale: "ar_AR",
  },
  en: {
    url: `${SITE_ORIGIN}/og/ai-solutions-egypt-v2-en.jpg`,
    alt: "AI Solutions Egypt: AI automation systems and AI agents for companies in Egypt and the GCC",
    ogLocale: "en_US",
  },
};

// Site name, language and image of the preview, for every page of a language.
export function shareMeta(locale: Locale) {
  const image = SHARE_IMAGE[locale];
  return [
    { property: "og:site_name", content: "AI Solutions Egypt" },
    { property: "og:locale", content: image.ogLocale },
    { property: "og:image", content: image.url },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image.url },
    { name: "twitter:image:alt", content: image.alt },
  ];
}
