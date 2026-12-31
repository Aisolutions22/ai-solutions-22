import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { localeFromPath, dicts, localizeHref } from "../lib/i18n";
import { Navbar } from "../components/Navbar";
import { AmbientBackground } from "../components/AmbientBackground";
import { Footer } from "../components/Footer";
import { organizationJsonLd } from "../lib/schema";
import { gaBootstrap, gaScriptSrc, trackPageView, trackContactClicks } from "../lib/analytics";
import { shareMeta } from "../lib/share";


// 404 page in the visitor's language, with the site's navbar and footer
// (step 8.6). It used to be English-only with the home page's title.
function NotFoundComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = localeFromPath(pathname);
  const d = dicts[locale];
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <AmbientBackground />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-md px-5 py-24 text-center">
        <p className="font-mono text-7xl font-bold text-foreground">404</p>
        <h1 className="mt-4 text-xl font-semibold text-foreground">{d.notFound.h1}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{d.notFound.desc}</p>
        <a
          href={localizeHref("/", locale)}
          className="mt-6 inline-flex items-center justify-center h-11 px-6 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition"
        >
          {d.notFound.home}
        </a>
      </main>
      <Footer />
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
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
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Default title for pages without their own, such as the 404 page.
      // The home page sets its full title in routes/index.tsx (step 8.6).
      { title: "AI Solutions Egypt" },
      {
        name: "description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يعمل تلقائياً.",
      },
      { name: "author", content: "AI Solutions Egypt" },
      {
        property: "og:title",
        content: "AI Solutions Egypt — أتمتة أعمال ووكلاء ذكاء اصطناعي مبنية على n8n",
      },
      {
        property: "og:description",
        content:
          "AI Solutions Egypt تبني أنظمة أتمتة أعمال ووكلاء ذكاء اصطناعي مخصصة على n8n، مع Dashboards ومواقع ويب لتحويل عملياتك اليدوية إلى نظام يعمل تلقائياً.",
      },
      { property: "og:type", content: "website" },
      // No twitter:title / twitter:description here: X falls back to each
      // page's og:title and og:description. A site-wide value made every page,
      // English included, share with the Arabic home-page title (step 8.5).
      // Preview image, site name and language for WhatsApp, LinkedIn, Facebook
      // and X: English pages get the English image, every other page the
      // Arabic one (step 11). The English 404 page has no route of its own, so
      // it keeps the Arabic image.
      ...shareMeta(localeFromPath(matches[matches.length - 1]?.pathname ?? "/")),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png", sizes: "192x192" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "48x48" },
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
    // Organization + founder structured data on every page (step 8).
    // Google Analytics 4 (step 10), then the structured data.
    scripts: [
      { src: gaScriptSrc, async: true },
      { children: gaBootstrap },
      { type: "application/ld+json", children: organizationJsonLd },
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
  // Path and query only. A link to a section of the same page (/#process,
  // /#contact, /#cases) changes the hash, not the page, so it is not a view.
  const page = useRouterState({ select: (s) => s.location.href.split("#")[0] });
  const firstPage = useRef(true);

  // The Google tag sends the page view for every page load by itself (P48).
  // A page view is sent from here only when the page changes inside the app
  // without a reload, after the head (and its title) has updated.
  useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false;
      return;
    }
    const id = window.setTimeout(trackPageView, 0);
    return () => window.clearTimeout(id);
  }, [page]);

  // WhatsApp and email clicks anywhere on the site.
  useEffect(() => {
    document.addEventListener("click", trackContactClicks, true);
    return () => document.removeEventListener("click", trackContactClicks, true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
