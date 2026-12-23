// Google Analytics 4 for aisolutions-egypt.com (step 10).
// Page views are sent by hand after each route change, once the new page
// title is in place, so reports show the right title for every page.
// In GA4 > Admin > Data streams > Enhanced measurement, "Page changes based on
// browser history events" must stay OFF, or client-side page views count twice.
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
export const gaBootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;if(location.hostname==='${PRODUCTION_HOST}'){gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{send_page_view:false});}`;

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
