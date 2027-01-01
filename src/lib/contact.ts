// Company contact details, kept in one place so every page shows the same
// values (decisions P29, P32 and P33 in the project log). Change them here only.
export const CONTACT_EMAIL = "sales@aisolutions-egypt.com";

// WhatsApp in international format without "+" or spaces, as wa.me expects.
export const WHATSAPP_NUMBER = "201038290203";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
// Opens a WhatsApp chat with a ready message (decision P32: booking goes to WhatsApp).
export function whatsappLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

// Shown to visitors; always render inside dir="ltr" so it reads correctly in Arabic.
export const WHATSAPP_DISPLAY = "+20 103 829 0203";

export const LINKEDIN_URL = "https://www.linkedin.com/company/ai-solutions-for-n8n-smart-agents/";
export const FACEBOOK_URL = "https://www.facebook.com/aisolutionsegypt";
export const INSTAGRAM_URL = "https://www.instagram.com/ai.solutions.egypt/";
export const YOUTUBE_URL = "https://www.youtube.com/@ai-solutions-egypt";

// The founder (decisions P02, P25 and D03).
export const FOUNDER_NAME = "Mohamed Ali Hafez";
export const FOUNDER_NAME_AR = "محمد علي حافظ";
export const FOUNDER_URL = "https://aisolutions-n8n.com";
// The founder's "about" page in the visitor's language (P63, P70). FOUNDER_URL stays the
// identity URL (the Person @id and url in the schema).
export const FOUNDER_PAGE = {
  ar: "https://aisolutions-n8n.com/ar/about",
  en: "https://aisolutions-n8n.com/about",
} as const;
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/moh-ali-ai-solutions/";
// One GitHub account for the founder and the company. It is listed on the
// founder (Person) only, with the same URL as on aisolutions-n8n.com.
export const FOUNDER_GITHUB_URL = "https://github.com/Aisolutions22";
