import { SITE_ORIGIN } from "./i18n";
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
  LINKEDIN_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
  FOUNDER_NAME,
  FOUNDER_NAME_AR,
  FOUNDER_URL,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_GITHUB_URL,
} from "./contact";
import { LOVABLE_PROFILE_URL } from "./lovable";

// Structured data that tells search engines and AI tools who the company is
// and who founded it (decisions D01, P24, P29). Only facts that are decided in
// the project log go here: no street address and no "registered company"
// claim until registration is complete (decision P05).
//
// One entity across both sites (decision P45): the company is defined here
// only, and the founder uses the same @id as on his own site
// (aisolutions-n8n.com), so search engines and AI tools join the two.
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
const FOUNDER_ID = `${FOUNDER_URL}/#person`;

export const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "AI Solutions Egypt",
      alternateName: "AI Solutions 22",
      url: `${SITE_ORIGIN}/`,
      // When the work started, confirmed by the founder on 1 Jan 2027; not a registration date (P05).
      foundingDate: "2025-01",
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
      // What the company builds (P70): its services, with Lovable for web apps and websites.
      knowsAbout: [
        "AI Automation",
        "n8n Workflow Automation",
        "AI Agents",
        "WhatsApp Business API",
        "Business Dashboards",
        "Lovable",
        "Web Application Development",
        "Digital Transformation",
      ],
      // The Lovable partner directory page is an independent source about the company (P72).
      sameAs: [LINKEDIN_URL, FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL, LOVABLE_PROFILE_URL],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER_NAME,
      alternateName: FOUNDER_NAME_AR,
      // Founder of this company, plus the title and description that both
      // sites use for him (P54), word for word as on aisolutions-n8n.com.
      jobTitle: ["Founder", "Business Development & AI Automation Consultant"],
      description:
        "Mohamed Ali Hafez is a business development and AI automation consultant in Cairo, Egypt, a Lovable Certified Expert, and the founder of AI Solutions Egypt. He has 13+ years in pharmaceutical sales and distribution, including hands-on SAP experience, and builds AI automation with n8n and Lovable for digital transformation projects in Egypt and the Gulf.",
      knowsAbout: [
        "Business Development",
        "AI Automation",
        "n8n",
        "Lovable",
        "SAP",
        "Digital Transformation",
        "Pharmaceutical Sales & Distribution",
        "Go-To-Market Strategy",
        "WhatsApp AI Agents",
      ],
      worksFor: { "@id": ORG_ID },
      url: FOUNDER_URL,
      // Personal profiles only; the company pages stay on the Organization.
      sameAs: [FOUNDER_LINKEDIN_URL, FOUNDER_GITHUB_URL],
    },
  ],
});
