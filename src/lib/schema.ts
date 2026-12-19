import { SITE_ORIGIN } from "./i18n";
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
  LINKEDIN_URL,
  FACEBOOK_URL,
  YOUTUBE_URL,
  FOUNDER_NAME,
  FOUNDER_NAME_AR,
  FOUNDER_URL,
  FOUNDER_LINKEDIN_URL,
} from "./contact";

// Structured data that tells search engines and AI tools who the company is
// and who founded it (decisions D01, P24, P29). Only facts that are decided in
// the project log go here: no street address and no "registered company"
// claim until registration is complete (decision P05).
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const FOUNDER_ID = `${SITE_ORIGIN}/about#founder`;

export const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "AI Solutions Egypt",
      alternateName: "AI Solutions 22",
      url: `${SITE_ORIGIN}/`,
      email: CONTACT_EMAIL,
      telephone: `+${WHATSAPP_NUMBER}`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: `+${WHATSAPP_NUMBER}`,
        availableLanguage: ["Arabic", "English"],
      },
      areaServed: [
        { "@type": "Country", name: "Egypt" },
        { "@type": "Place", name: "Gulf Cooperation Council (GCC)" },
      ],
      founder: { "@id": FOUNDER_ID },
      sameAs: [LINKEDIN_URL, FACEBOOK_URL, YOUTUBE_URL],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER_NAME,
      alternateName: FOUNDER_NAME_AR,
      jobTitle: "Founder",
      worksFor: { "@id": ORG_ID },
      url: FOUNDER_URL,
      sameAs: [FOUNDER_URL, FOUNDER_LINKEDIN_URL],
    },
  ],
});
