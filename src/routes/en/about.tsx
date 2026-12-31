import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/pages/AboutPage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";

export const Route = createFileRoute("/en/about")({
  head: () => ({
    meta: [
      { title: "About Our AI Automation Team | AI Solutions Egypt" },
      { name: "description", content: "A founder-led team building AI automation and internal tools for sales and operations teams in Egypt and the GCC: healthcare, construction and training." },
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
