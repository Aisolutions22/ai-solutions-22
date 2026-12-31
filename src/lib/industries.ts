import type { Locale } from "./i18n";
import { SITE_ORIGIN } from "./i18n";
import { ORG_ID } from "./schema";

// Industry pages (/industries/<slug>, and /en/industries/<slug>). The plan's
// page list in file 02 names them; pharmaceutical distribution comes first, as
// the plan's most important page and the lead page under the healthcare
// umbrella (P36). Every statement is either decided in file 02 or confirmed by
// Mohamed on 31 December 2026: integrations (SAP, Odoo, Excel and others),
// replies in Egyptian Arabic and every Gulf dialect, and no named pharma
// distribution client yet, so the page shows no client figures. The workflow
// card is an example and says so.

export type IndustryItem = { title: string; desc: string };
export type IndustrySolution = { title: string; desc: string; tools: string };
export type IndustryFaq = { q: string; a: string };
export type IndustryWork = { name: string; desc: string; href: string; external?: boolean };
export type IndustryFlow = { status: string; title: string; steps: { title: string; tag: string }[]; caption: string };

export type Industry = {
  slug: string;
  parent: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroDesc: string;
  proof: string;
  waMessage: string;
  flow: IndustryFlow;
  painsH2: string;
  pains: IndustryItem[];
  solutionsH2: string;
  solutionsDesc: string;
  solutions: IndustrySolution[];
  whyH2: string;
  why: IndustryItem[];
  stepsH2: string;
  steps: IndustryItem[];
  workH2: string;
  work: IndustryWork[];
  faqH2: string;
  faq: IndustryFaq[];
  ctaH2: string;
  ctaDesc: string;
};

const INDUSTRIES: Record<string, Record<Locale, Industry>> = {
  "pharmaceutical-distribution": {
    ar: {
      slug: "pharmaceutical-distribution",
      parent: "القطاع الطبي",
      name: "توزيع الأدوية",
      seoTitle: "أتمتة مبيعات توزيع الأدوية | AI Solutions Egypt",
      seoDescription:
        "أنظمة ذكاء اصطناعي لشركات توزيع الأدوية في مصر والخليج: وكيل واتساب يسجّل طلبات الصيدليات، ومتابعة المندوبين، وتنبيه مبكر، ولوحة يومية للإدارة.",
      heroTitle: "أتمتة المبيعات بالذكاء الاصطناعي لشركات توزيع الأدوية",
      heroDesc:
        "نبني لشركات توزيع الأدوية في مصر والخليج أنظمة تسجّل طلبات الصيدليات من واتساب تلقائياً، وتتابع المندوبين، وتنبّه الإدارة مبكراً، وتعرض أرقام اليوم في لوحة واحدة، مرتبطة بأنظمتك الحالية.",
      proof: "يقود الفريق مؤسس لديه أكثر من 13 عاماً في مبيعات وتوزيع الأدوية.",
      waMessage: "مرحباً، أرغب في طلب ديمو مجاني لأتمتة مبيعات توزيع الأدوية.",
      flow: {
        status: "يعمل الآن",
        title: "من طلب الصيدلية إلى لوحة المبيعات",
        steps: [
          { title: "طلب صيدلية على واتساب", tag: "WhatsApp Business API" },
          { title: "مطابقة الأصناف مع قائمتك", tag: "AI Agent" },
          { title: "تسجيل الطلب في نظامك", tag: "SAP · Odoo · Excel" },
          { title: "تأكيد للصيدلية وإشعار للمندوب", tag: "WhatsApp" },
          { title: "تحديث لوحة المبيعات اليومية", tag: "Dashboard" },
        ],
        caption: "مثال توضيحي لطريقة عمل workflow على n8n، وليس بيانات عميل.",
      },
      painsH2: "أين يضيع الوقت في شركات التوزيع؟",
      pains: [
        { title: "طلبات تُكتب مرتين", desc: "تصل طلبات الصيدليات على واتساب والهاتف، ثم يعاد إدخالها يدوياً في النظام، فتتأخر وتكثر الأخطاء." },
        { title: "متابعة بالمكالمات", desc: "تقارير زيارات المندوبين متأخرة أو ناقصة، والمشرف يتابع الميدان بالاتصال." },
        { title: "عميل يقل سحبه دون أن يلاحظ أحد", desc: "انخفاض سحب الصيدلية يظهر بعد أسابيع، عندما يصبح استرجاعها أصعب." },
        { title: "إدارة تنتظر نهاية الشهر", desc: "أرقام المبيعات الحقيقية تصل في تقارير نهاية الشهر، بعد فوات وقت التصرف." },
      ],
      solutionsH2: "ماذا نبني لشركة التوزيع",
      solutionsDesc: "أربعة أنظمة يمكن البدء بأي منها، وتعمل معاً فوق أنظمتك الحالية.",
      solutions: [
        {
          title: "وكيل طلبات على واتساب للصيدليات",
          desc: "يستقبل طلب الصيدلية نصاً أو صوتاً أو صورة لقائمة الطلب، ويفهمه باللهجة المصرية واللهجات الخليجية، ويطابق الأصناف مع قائمتك، ثم يسجّل الطلب في نظامك ويرسل تأكيداً للصيدلية. والحالات غير الواضحة تُحوَّل إلى فريق المبيعات.",
          tools: "WhatsApp Business API · AI Agent · ERP",
        },
        {
          title: "متابعة المندوبين وتقارير الزيارات",
          desc: "خطة زيارات يومية لكل مندوب، وتقرير الزيارة يُسجَّل من الموبايل، وتنبيه للمشرف عند الزيارات الفائتة.",
          tools: "n8n · Forms · CRM",
        },
        {
          title: "تنبيه مبكر بالعملاء الذين يقل سحبهم",
          desc: "يقارن النظام مسحوبات كل صيدلية بمعدلها المعتاد، وينبّه المندوب والمشرف عندما يقل السحب، قبل أن تنتقل الصيدلية إلى موزع آخر.",
          tools: "n8n · AI · ERP",
        },
        {
          title: "لوحة يومية للإدارة",
          desc: "مبيعات اليوم حسب المنطقة والمندوب والصنف، والعملاء المعرّضون للخسارة، في لوحة واحدة تتحدّث تلقائياً.",
          tools: "Dashboard · n8n",
        },
      ],
      whyH2: "لماذا AI Solutions Egypt لشركات التوزيع",
      why: [
        { title: "نفهم السوق قبل التقنية", desc: "خبرة المؤسس في مبيعات وتوزيع الأدوية تجعلنا نبدأ من دورة البيع الفعلية: الصيدلية، والمندوب، والمخزن، والتحصيل." },
        { title: "نربط مع أنظمتك الحالية", desc: "نبني على n8n ونربط مع SAP وOdoo وExcel وغيرها، دون استبدال النظام الذي يعمل عليه فريقك." },
        { title: "ديمو قبل أي دفع", desc: "مكالمة 30 دقيقة، ثم ديمو مجاني لـ workflow واحد قبل أن تدفع أي شيء. عدد محدود كل شهر." },
      ],
      stepsH2: "كيف نبدأ معك",
      steps: [
        { title: "مكالمة 30 دقيقة", desc: "نفهم دورة الطلب عندك ونحدد الخطوة التي تستهلك أكبر قدر من الوقت." },
        { title: "ديمو مجاني", desc: "نبني workflow واحداً على بيانات تجريبية، وتراه يعمل قبل أي التزام." },
        { title: "التنفيذ والتسليم", desc: "نربط النظام ببياناتك الحقيقية، وندرّب فريقك، ونتابع بعد الإطلاق. المدة عادة من أسبوعين إلى شهر." },
      ],
      workH2: "من أعمالنا في القطاع الطبي وعلى واتساب",
      work: [
        {
          name: "Inspire Pharma",
          desc: "عرض تفاعلي لإدارة شركة أدوية يشرح خطة تحول بالذكاء الاصطناعي على 12 شهراً: الأتمتة، والفريق، والأثر، والمخاطر.",
          href: "https://inspire-ai-digital-transformation.lovable.app",
          external: true,
        },
        { name: "وكيل مبيعات واتساب بزنس API", desc: "نظام واحد حلّ محل فريق مبيعات كامل من خمسة موظفين.", href: "/case-studies/whatsapp-business-sales-agent" },
        { name: "أتمتة عيادة الأسنان", desc: "حجز وتذكير ومتابعة مرضى بالكامل، بدون عبء إداري يومي.", href: "/case-studies/dental-clinic-automation" },
      ],
      faqH2: "أسئلة شائعة عن أتمتة توزيع الأدوية",
      faq: [
        {
          q: "هل يفهم الوكيل طلبات الصيدليات باللهجة المصرية والخليجية؟",
          a: "نعم. يرد باللهجة المصرية وكل اللهجات الخليجية، ونربطه بقائمة أصنافك حتى يتعرف على الأسماء التجارية والاختصارات التي يستخدمها عملاؤك.",
        },
        { q: "هل يرتبط النظام بالـ ERP الذي نستخدمه؟", a: "نعم. نربط مع SAP وOdoo وExcel وغيرها، ويُسجَّل الطلب مباشرة في نظامك دون إعادة إدخال." },
        { q: "كم يستغرق التنفيذ؟", a: "عادة من أسبوعين إلى شهر، حسب عدد الأنظمة والخطوات، ويبدأ بديمو مجاني لـ workflow واحد." },
        {
          q: "من يملك الـ workflows والبيانات؟",
          a: "تتحدد ملكية الـ workflows ومكان تشغيلها في الاتفاق: على حسابك أو على حسابنا. وبيانات عملائك تبقى ملكاً لك.",
        },
        {
          q: "ماذا يحدث إذا كان الطلب غير واضح؟",
          a: "يسأل الوكيل الصيدلية عن التفاصيل الناقصة، وإذا لم يتضح الطلب يحوّله إلى فريق المبيعات مع المحادثة كاملة.",
        },
        { q: "هل تعملون مع شركات توزيع في السعودية والخليج؟", a: "نعم. نعمل مع شركات في مصر والخليج، والوكيل يرد بكل اللهجات الخليجية." },
      ],
      ctaH2: "هل تريد أن ترى النظام يعمل على دورة الطلب في شركتك؟",
      ctaDesc: "مكالمة 30 دقيقة، ثم ديمو مجاني لـ workflow واحد قبل أي التزام. عدد محدود كل شهر.",
    },
    en: {
      slug: "pharmaceutical-distribution",
      parent: "Healthcare & pharma",
      name: "Pharmaceutical distribution",
      seoTitle: "Pharma distributor sales automation | AI Solutions Egypt",
      seoDescription:
        "AI systems for pharmaceutical distributors in Egypt and the GCC: a WhatsApp agent that logs pharmacy orders, rep follow-up, early alerts and a daily management dashboard.",
      heroTitle: "AI sales automation for pharmaceutical distributors",
      heroDesc:
        "We build systems for pharmaceutical distributors in Egypt and the GCC that log pharmacy orders from WhatsApp automatically, follow up your reps, alert management early and show today's numbers on one dashboard, connected to the systems you already use.",
      proof: "Led by a founder with 13+ years in pharmaceutical sales and distribution.",
      waMessage: "Hello, I'd like to request a free demo of sales automation for pharmaceutical distribution.",
      flow: {
        status: "Running",
        title: "From a pharmacy order to the sales dashboard",
        steps: [
          { title: "Pharmacy order on WhatsApp", tag: "WhatsApp Business API" },
          { title: "Items matched to your product list", tag: "AI Agent" },
          { title: "Order logged in your system", tag: "SAP · Odoo · Excel" },
          { title: "Pharmacy confirmed, rep notified", tag: "WhatsApp" },
          { title: "Daily sales dashboard updated", tag: "Dashboard" },
        ],
        caption: "An example of how an n8n workflow runs, not client data.",
      },
      painsH2: "Where distributors lose time",
      pains: [
        { title: "Orders typed twice", desc: "Pharmacy orders arrive on WhatsApp and by phone, then get re-entered by hand, so they are late and error-prone." },
        { title: "Follow-up by phone calls", desc: "Rep visit reports are late or incomplete, and supervisors track the field by calling around." },
        { title: "Customers slipping away unnoticed", desc: "A pharmacy ordering less shows up weeks later, when it is harder to win back." },
        { title: "Management waits for month-end", desc: "Real sales figures arrive in month-end reports, after the moment to act has passed." },
      ],
      solutionsH2: "What we build for distributors",
      solutionsDesc: "Four systems you can start with any of, working together on top of your current systems.",
      solutions: [
        {
          title: "WhatsApp order agent for pharmacies",
          desc: "Takes the pharmacy's order as text, voice or a photo of the order list, understands Egyptian and Gulf dialects, matches items against your product list, logs the order in your system and confirms it to the pharmacy. Unclear cases go to your sales team.",
          tools: "WhatsApp Business API · AI Agent · ERP",
        },
        {
          title: "Rep follow-up and visit reports",
          desc: "A daily visit plan for each rep, visit reports logged from the phone, and an alert to the supervisor when a visit is missed.",
          tools: "n8n · Forms · CRM",
        },
        {
          title: "Early alerts on customers ordering less",
          desc: "The system compares each pharmacy's orders with its usual level and alerts the rep and supervisor when orders drop, before the pharmacy moves to another distributor.",
          tools: "n8n · AI · ERP",
        },
        {
          title: "A daily dashboard for management",
          desc: "Today's sales by region, rep and item, plus customers at risk, on one dashboard that updates itself.",
          tools: "Dashboard · n8n",
        },
      ],
      whyH2: "Why AI Solutions Egypt for distributors",
      why: [
        { title: "We know the market before the tech", desc: "Our founder's years in pharmaceutical sales and distribution mean we start from the real sales cycle: the pharmacy, the rep, the warehouse and collections." },
        { title: "We connect to what you already use", desc: "We build on n8n and connect to SAP, Odoo, Excel and more, without replacing the system your team works in." },
        { title: "A demo before any payment", desc: "A 30-minute call, then a free demo of one workflow before you pay anything. Limited each month." },
      ],
      stepsH2: "How we start",
      steps: [
        { title: "A 30-minute call", desc: "We map your order cycle and find the step that costs the most time." },
        { title: "A free demo", desc: "We build one workflow on sample data, and you see it working before any commitment." },
        { title: "Build and handover", desc: "We connect the system to your real data, train your team and follow up after launch. Usually two weeks to a month." },
      ],
      workH2: "Our work in healthcare and on WhatsApp",
      work: [
        {
          name: "Inspire Pharma",
          desc: "An interactive briefing that takes a pharma company's leadership through a 12-month AI plan: automation, people, impact and risk.",
          href: "https://inspire-ai-digital-transformation.lovable.app",
          external: true,
        },
        { name: "WhatsApp Business API sales agent", desc: "A single system that replaced an entire five-person sales team.", href: "/case-studies/whatsapp-business-sales-agent" },
        { name: "Dental clinic automation", desc: "End-to-end booking, reminders, and patient follow-up — without a daily admin burden.", href: "/case-studies/dental-clinic-automation" },
      ],
      faqH2: "FAQ: automating pharmaceutical distribution",
      faq: [
        {
          q: "Does the agent understand pharmacy orders in Egyptian and Gulf dialects?",
          a: "Yes. It replies in Egyptian Arabic and every Gulf dialect, and we connect it to your product list so it recognises the brand names and abbreviations your customers use.",
        },
        { q: "Does it connect to the ERP we use?", a: "Yes. We connect to SAP, Odoo, Excel and more, and the order lands directly in your system with no re-entry." },
        { q: "How long does it take?", a: "Usually two weeks to a month, depending on the number of systems and steps, starting with a free demo of one workflow." },
        {
          q: "Who owns the workflows and the data?",
          a: "Ownership of the workflows and where they run are set in the agreement: on your account or ours. Your customers' data stays yours.",
        },
        {
          q: "What if an order is unclear?",
          a: "The agent asks the pharmacy for the missing details, and if the order is still unclear it hands it to your sales team with the full conversation.",
        },
        { q: "Do you work with distributors in Saudi Arabia and the GCC?", a: "Yes. We work with companies in Egypt and the GCC, and the agent replies in every Gulf dialect." },
      ],
      ctaH2: "Want to see the system working on your order cycle?",
      ctaDesc: "A 30-minute call, then a free demo of one workflow before any commitment. Limited each month.",
    },
  },
};

export const industrySlugs = Object.keys(INDUSTRIES);

export function industryExists(slug: string): boolean {
  return slug in INDUSTRIES;
}

export function getIndustry(slug: string, locale: Locale): Industry | undefined {
  return INDUSTRIES[slug]?.[locale];
}

// Service, FAQPage and BreadcrumbList for an industry page. The provider is
// the one Organization defined in schema.ts (same @id on every page).
export function industryJsonLd(ind: Industry, url: string, locale: Locale): object[] {
  const home = locale === "ar" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}/en`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: ind.heroTitle,
      serviceType: locale === "ar" ? "أتمتة المبيعات بالذكاء الاصطناعي" : "AI sales automation",
      description: ind.seoDescription,
      url,
      provider: { "@id": ORG_ID },
      areaServed: locale === "ar" ? ["مصر", "دول الخليج العربي"] : ["Egypt", "GCC countries"],
      audience: { "@type": "BusinessAudience", audienceType: ind.name },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ind.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AI Solutions Egypt", item: home },
        { "@type": "ListItem", position: 2, name: ind.parent, item: locale === "ar" ? `${SITE_ORIGIN}/#sectors` : `${SITE_ORIGIN}/en#sectors` },
        { "@type": "ListItem", position: 3, name: ind.name, item: url },
      ],
    },
  ];
}
