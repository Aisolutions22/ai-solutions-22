import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/pages/AboutPage";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — فريق أتمتة أعمال ووكلاء AI | AI Solutions Egypt" },
      { name: "description", content: "AI Solutions Egypt فريق يقوده مؤسسه، يبني أنظمة أتمتة وأدوات داخلية بالذكاء الاصطناعي لفرق المبيعات والتشغيل في مصر والخليج، مع تخصص في الأدوية والتوزيع الطبي والإنشاءات والهندسة والتدريب والتعليم." },
      { property: "og:title", content: "من نحن | AI Solutions Egypt" },
      { property: "og:description", content: "قصة AI Solutions Egypt وتخصصاتها، وأمثلة من مشاريع حقيقية في 11 قطاعاً، والمؤسس محمد علي حافظ." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_ORIGIN + "/about" },
    ],
    links: [
      { rel: "canonical", href: SITE_ORIGIN + "/about" },
      ...hreflangLinks("/about"),
    ],
  }),
  component: AboutPage,
});
