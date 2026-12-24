// Google Analytics 4 for aisolutions-egypt.com (step 10).
// The Google tag of this property sends the page_view for every page load by
// itself: it starts on gtm.init and ignores the config command from the page
// (checked on the live site on 24 December, decision P48), so the code sends no
// page_view on load. Every link on the site is a normal link, so every page is
// a full load with its title already in the HTML. trackPageView is kept only
// for a route change inside the app without a reload, which the site does not
// use today.
// In GA4 > Admin > Data streams > Enhanced measurement, "Page changes based on
// browser history events" must stay OFF, or such route changes count twice.
export const GA_MEASUREMENT_ID = "G-7D3Z4V2ZD7";
const PRODUCTION_HOST = "aisolutions-egypt.com";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

// Inline bootstrap. Data is only collected on the production domain, so the
// Lovable preview and local builds never add visits to the reports.
export const gaBootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;if(location.hostname==='${PRODUCTION_HOST}'){gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');}`;

export const gaScriptSrc = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

function gtag(...args: unknown[]) {
  if (typeof window === "undefined" || window.location.hostname !== PRODUCTION_HOST) return;
  window.gtag?.(...args);
}

export function trackPageView() {
  gtag("event", "page_view", {
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
  });
}

// One listener for the whole site: every WhatsApp button counts as a lead
// (mark generate_lead as a key event in GA4), every email link as a contact.
export function trackContactClicks(event: MouseEvent) {
  const target = event.target as Element | null;
  const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!link) return;
  const href = link.getAttribute("href") ?? "";
  const params = {
    page_path: window.location.pathname,
    link_text: (link.textContent ?? "").trim().slice(0, 100),
  };
  if (href.startsWith("https://wa.me/")) {
    gtag("event", "generate_lead", { method: "whatsapp", ...params });
  } else if (href.startsWith("mailto:")) {
    gtag("event", "contact", { method: "email", ...params });
  }
}
