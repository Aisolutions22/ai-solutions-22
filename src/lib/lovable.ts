import { SITE_ORIGIN, type Locale } from "@/lib/i18n";

// Lovable on the company site (decisions P62, P69, P70). Facts, pictures, badges and project
// names are the same as on aisolutions-n8n.com; the words are the company's own.
// Badge rules (Lovable partner portal, 25 Dec 2026): show the official files only while the
// certification is active (to 24 Dec 2027), never recoloured, cropped, animated or redrawn,
// never the Lovable logo on its own, and nothing that suggests Lovable sponsors our work.
export const LOVABLE_PROFILE_URL = "https://lovable.dev/partners/partner-directory/ai-solutions-egypt";
export const LOVABLE_CREDENTIAL = "Lovable Certified Expert · Website + App builder";

// One total for the whole site (P69): every project delivered, n8n and Lovable together.
export const TOTAL_PROJECTS = 32;

type LS = Record<Locale, string>;

export type LovableProject = {
  name: string;
  type: LS;
  text: LS;
  image: string;
  url?: string;
  caseStudy?: string;
  private?: boolean;
};

// The same projects as the personal site's Lovable list, except this website itself (10).
export const lovableProjects: LovableProject[] = [
  {
    name: "Crunchy",
    type: { ar: "نظام مطاعم", en: "Restaurant system" },
    text: {
      ar: "نظام طلبات وإدارة بلغتين لمطعم Crunchy: حسابات للعملاء، وتقارير للإدارة، وإقفال يومي تلقائي، ومزامنة مع Google Sheets.",
      en: "A bilingual ordering and management system for Crunchy: customer accounts, management reports, an automatic daily close and Google Sheets sync.",
    },
    image: "/images/lovable/crunchy.webp",
    url: "https://crunchy-food.lovable.app",
    caseStudy: "/case-studies/crunchy-restaurant-ordering",
  },
  {
    name: "Hegazy Group",
    type: { ar: "موقع B2B", en: "B2B website" },
    text: {
      ar: "موقع B2B بلغتين لتوريد الألومنيوم الصناعي: كتالوج منتجات لتسعة قطاعات، وطلب عرض سعر برقم مرجعي وتنبيه بالبريد.",
      en: "A bilingual B2B website for industrial aluminium supply: a product catalogue for nine industries and quote requests with a reference number and an email alert.",
    },
    image: "/images/lovable/hegazy-website.webp",
    url: "https://hegazygroup-metals.com",
  },
  {
    name: "Hegazy GTM OS",
    type: { ar: "نظام CRM", en: "CRM" },
    text: {
      ar: "نظام CRM داخلي للإدارة والمبيعات: تقييم الحسابات، والأطنان الشهرية، والإيرادات والهوامش، وتوقعات 12 شهراً.",
      en: "An internal CRM for management and sales: account scoring, monthly tonnage, revenue and margins, and 12-month forecasts.",
    },
    image: "/images/lovable/hegazy-gtm-card.webp",
    private: true,
  },
  {
    name: "Ai Tasks Solutions",
    type: { ar: "إدارة مهام", en: "Task management" },
    text: {
      ar: "نظام مهام للفرق بالعربية أولاً: لكل مهمة مسؤول وموعد ومحادثة، وصلاحيات حسب الدور، وتنبيهات بالبريد، وأرشيف في Google Sheets.",
      en: "A team task system, Arabic first: every task has an owner, a deadline and a thread, with role-based access, email alerts and a Google Sheets archive.",
    },
    image: "/images/lovable/ai-tasks-card.webp",
    private: true,
  },
  {
    name: "Asir Fish Farming",
    type: { ar: "منصة مستثمرين", en: "Investor platform" },
    text: {
      ar: "منصة لشراكة المستثمرين في مزرعة أسماك: حاسبة للعوائد، وتوزيع واضح للأرباح، ورسوم للأحواض ودورة المياه، والعقد بلغة مبسطة.",
      en: "An investor partnership platform for a fish farm: a returns calculator, a clear profit split, tank and water-cycle visuals, and the contract in plain language.",
    },
    image: "/images/lovable/asir-fish.webp",
  },
  {
    name: "Inspire Pharma",
    type: { ar: "عرض تفاعلي", en: "Executive briefing" },
    text: {
      ar: "عرض تفاعلي لإدارة شركة أدوية يشرح خطة تحول بالذكاء الاصطناعي على 12 شهراً: الأتمتة، والفريق، والأثر، والمخاطر.",
      en: "An interactive briefing that takes a pharma company's leadership through a 12-month AI plan: automation, people, impact and risk.",
    },
    image: "/images/lovable/inspire-pharma.webp",
    url: "https://inspire-ai-digital-transformation.lovable.app",
  },
  {
    name: "Clinical RAG",
    type: { ar: "مساعد ذكاء اصطناعي", en: "AI assistant" },
    text: {
      ar: "رفيق دراسة ADHD: مساعد ذكاء اصطناعي مسؤول يذكر مصدر كل إجابة، ويرفض أسئلة الأدوية والتشخيص.",
      en: "An ADHD study companion: a responsible AI assistant that names the source of every answer and refuses medication and diagnosis questions.",
    },
    image: "/images/lovable/adhd-card.webp",
    url: "https://adhd-study-flow-friend.lovable.app",
  },
  {
    name: "You AI",
    type: { ar: "موقع", en: "Website" },
    text: {
      ar: "موقع B2B بالعربية والإنجليزية لشركة ذكاء اصطناعي سعودية، يضم تقييماً لجاهزية الشركات وحاسبة للعائد.",
      en: "A bilingual B2B website for a Saudi AI company, with an AI-readiness assessment and an ROI calculator.",
    },
    image: "/images/lovable/you-ai.webp",
    url: "https://you-ai.io",
  },
  {
    name: "My Private AI",
    type: { ar: "مساعد ذكاء اصطناعي", en: "AI assistant" },
    text: {
      ar: "مساعد يجيب من ملفاتك فقط: ترفع ملف PDF أو Word، وتسأل بالعربية، وترى مصدر كل إجابة داخل الملف.",
      en: "An assistant that answers only from your own files: upload a PDF or Word file, ask in Arabic, and see where each answer comes from.",
    },
    image: "/images/lovable/my-private-ai.webp",
  },
  {
    name: "AI Marketing Solutions",
    type: { ar: "ديمو تفاعلي", en: "Interactive demo" },
    text: {
      ar: "ديمو يقارن التسويق اليدوي بمحرك نمو بالذكاء الاصطناعي، مع رحلة العميل وحاسبة للأثر المالي. أرقامه توضيحية.",
      en: "A demo that compares manual marketing with an AI growth engine, with the customer journey and a financial-impact calculator. Its figures are illustrative.",
    },
    image: "/images/lovable/ai-marketing-card.webp",
    url: "https://ai-marketing-solutions.lovable.app",
  },
];

// Search engines and AI tools read the list as data (P70, item 6).
export const lovableItemList = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_ORIGIN}${locale === "ar" ? "/" : "/en"}#lovable`,
  name: locale === "ar" ? "تطبيقات ومواقع نبنيها بـ Lovable" : "Apps and websites we build with Lovable",
  numberOfItems: lovableProjects.length,
  itemListElement: lovableProjects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: p.name,
      genre: p.type[locale],
      description: p.text[locale],
      image: `${SITE_ORIGIN}${p.image}`,
      creator: { "@id": `${SITE_ORIGIN}/#organization` },
      ...(p.url ? { url: p.url } : {}),
    },
  })),
});
