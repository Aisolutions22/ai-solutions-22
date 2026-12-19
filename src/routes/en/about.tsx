import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/pages/AboutPage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";

export const Route = createFileRoute("/en/about")({
  head: () => ({
    meta: [
      { title: "About — Business automation & AI agents team | AI Solutions Egypt" },
      { name: "description", content: "AI Solutions Egypt is a founder-led team building AI automation systems and internal tools for sales and operations teams in Egypt and the GCC, focused on pharmaceutical distribution, construction and engineering, and training and education." },
      { property: "og:title", content: "About | AI Solutions Egypt" },
      { property: "og:description", content: "The story and focus of AI Solutions Egypt, examples of real projects across 11 industries, and founder Mohamed Ali Hafez." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_ORIGIN + "/en/about" },
    ],
    links: [
      { rel: "canonical", href: SITE_ORIGIN + "/en/about" },
      ...hreflangLinks("/about"),
    ],
  }),
  component: AboutPage,
});
