import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { localeFromPath } from "../lib/i18n";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n",
      },
      {
        name: "description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يشتغل لوحده.",
      },
      { name: "author", content: "AI Solutions Egypt" },
      {
        property: "og:title",
        content: "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n",
      },
      {
        property: "og:description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يشتغل لوحده.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n" },
      { name: "twitter:description", content: "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يشتغل لوحده." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/KtqGVkh2ZOQmeKb7IKlh7rKzoS92/social-images/social-1784851075497-28a93424-7f55-4fdb-a7a3-577d45c4ebec.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/KtqGVkh2ZOQmeKb7IKlh7rKzoS92/social-images/social-1784851075497-28a93424-7f55-4fdb-a7a3-577d45c4ebec.webp" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://aisolutions22.cloud/#organization",
              name: "AI Solutions Egypt",
              alternateName: ["AI Solutions"],
              url: "https://aisolutions22.cloud",
              description:
                "Business automation and AI agents built on n8n: WhatsApp AI sales agents, workflow automation and sales dashboards for companies in Egypt, Saudi Arabia and the GCC.",
              founder: { "@id": "https://aisolutions22.cloud/#founder" },
              areaServed: ["EG", "SA", "AE"],
              knowsAbout: ["n8n", "Business process automation", "AI agents", "WhatsApp Business API", "Sales dashboards", "Pharmaceutical distribution"],
            },
            {
              "@type": "Person",
              "@id": "https://aisolutions22.cloud/#founder",
              name: "Mohamed Ali Hafez",
              alternateName: "محمد علي حافظ",
              jobTitle: "Founder",
              worksFor: { "@id": "https://aisolutions22.cloud/#organization" },
              url: "https://aisolutions-n8n.com",
              sameAs: ["https://aisolutions-n8n.com"],
              knowsAbout: ["Pharmaceutical sales", "Pharmaceutical distribution", "n8n", "AI automation"],
            },
          ],
        }),
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = localeFromPath(pathname);
  const isEn = locale === "en";
  const themeInit = `(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s?s==='dark':m;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;
  return (
    <html lang={isEn ? "en" : "ar"} dir={isEn ? "ltr" : "rtl"}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}



function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
