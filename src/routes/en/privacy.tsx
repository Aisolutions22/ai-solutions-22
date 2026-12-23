import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";

export const Route = createFileRoute("/en/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy | AI Solutions Egypt" },
      { name: "description", content: "How AI Solutions Egypt handles data from site visitors and from people who contact it on WhatsApp or by email, and how it uses Google Analytics." },
      { property: "og:title", content: "Privacy policy | AI Solutions Egypt" },
      { property: "og:description", content: "How AI Solutions Egypt handles data from site visitors and from people who contact it on WhatsApp or by email, and how it uses Google Analytics." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_ORIGIN + "/en/privacy" },
    ],
    links: [
      { rel: "canonical", href: SITE_ORIGIN + "/en/privacy" },
      ...hreflangLinks("/privacy"),
    ],
  }),
  component: PrivacyPage,
});
