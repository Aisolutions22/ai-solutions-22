import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";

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
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يشتغل لوحده.",
      },
      { property: "og:title", content: "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n" },
      {
        property: "og:description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يشتغل لوحده.",
      },
      { property: "og:url", content: SITE_ORIGIN + "/" },
    ],
  }),
  component: HomePage,
});
