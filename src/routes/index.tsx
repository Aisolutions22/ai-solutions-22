import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";
import { lovableItemList } from "@/lib/lovable";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: SITE_ORIGIN + "/" },
      ...hreflangLinks("/"),
    ],
    meta: [
      { title: "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n" },
      {
        name: "description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يعمل تلقائياً.",
      },
      { property: "og:title", content: "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n" },
      {
        property: "og:description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يعمل تلقائياً.",
      },
      { property: "og:url", content: SITE_ORIGIN + "/" },
    ],
    // The Lovable projects on this page, as a list search engines and AI tools can read (P70).
    scripts: [{ type: "application/ld+json", children: JSON.stringify(lovableItemList("ar")) }],
  }),
  component: HomePage,
});
