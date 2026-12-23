import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية | AI Solutions Egypt" },
      { name: "description", content: "كيف تتعامل AI Solutions Egypt مع بيانات زوار موقعها ومن يتواصل معها عبر واتساب والبريد الإلكتروني، واستخدام Google Analytics." },
      { property: "og:title", content: "سياسة الخصوصية | AI Solutions Egypt" },
      { property: "og:description", content: "كيف تتعامل AI Solutions Egypt مع بيانات زوار موقعها ومن يتواصل معها عبر واتساب والبريد الإلكتروني، واستخدام Google Analytics." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_ORIGIN + "/privacy" },
    ],
    links: [
      { rel: "canonical", href: SITE_ORIGIN + "/privacy" },
      ...hreflangLinks("/privacy"),
    ],
  }),
  component: PrivacyPage,
});
