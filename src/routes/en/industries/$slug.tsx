import { createFileRoute, notFound } from "@tanstack/react-router";
import { industryExists, getIndustry, industryJsonLd } from "@/lib/industries";
import { hreflangLinks, SITE_ORIGIN } from "@/lib/i18n";
import { IndustryPage, IndustryNotFoundPage } from "@/pages/IndustryPage";

export const Route = createFileRoute("/en/industries/$slug")({
  loader: ({ params }) => {
    if (!industryExists(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Page not found | AI Solutions Egypt" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const ind = getIndustry(params.slug, "en")!;
    const arPath = `/industries/${ind.slug}`;
    const url = SITE_ORIGIN + "/en" + arPath;
    return {
      meta: [
        { title: ind.seoTitle },
        { name: "description", content: ind.seoDescription },
        { property: "og:title", content: ind.heroTitle },
        { property: "og:description", content: ind.seoDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks(arPath)],
      scripts: industryJsonLd(ind, url, "en").map((o) => ({ type: "application/ld+json", children: JSON.stringify(o) })),
    };
  },
  component: RouteComponent,
  notFoundComponent: IndustryNotFoundPage,
});

function RouteComponent() {
  const { slug } = Route.useLoaderData();
  return <IndustryPage slug={slug} />;
}
