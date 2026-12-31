import type { ProductRange, ProductSlug } from "../products";
import type { QuoteDelivery, QuoteProduct, QuoteQuantity } from "../quote-options";

export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export type Dictionary = {
  localeName: string;
  direction: "ltr" | "rtl";
  metadata: { title: string; description: string };
  nav: {
    home: string; collection: string; wholesale: string; retail: string; blog: string; quote: string; about: string;
    menu: string; openMenu: string; closeMenu: string; quickActions: string; barWholesale: string; barRetail: string;
  };
  topbar: string[];
  hero: { eyebrow: string; before: string; accent: string; after: string; body: string; wholesale: string; retail: string; priceLine: string; quote: string; quoteShort: string; whatsapp: string };
  stats: Array<{ value: string; label: string }>;
  markets: { title: string; items: string[] };
  products: {
    eyebrow: string; title: string;
    names: Record<ProductSlug, string>;
    ranges: Record<ProductRange, string>;
    alts: Record<ProductRange, string>;
    filterAll: string; filtersLabel: string; showAll: string; showLess: string;
  };
  pricing: {
    eyebrow: string; title: string; zonesLabel: string; pieces: string;
    tier: string; tierLine: string; perUnit: string; tierCta: string;
    columns: { quantity: string; unit: string; total: string; discount: string };
    zones: {
      europe: { tab: string; name: string; head: string; body: string; note: string };
      cairo: { tab: string; name: string; head: string; body: string; note: string };
      quote: { tab: string; head: string; body: string; cardTitle: string; cardBody: string; cta: string };
    };
  };
  retail: { eyebrow: string; title: string; body: string; cta: string; ranges: [string, string]; unit: string };
  why: { title: string; items: Array<{ title: string; body: string }> };
  factory: { title: string; imageAlt: string; body: string; stats: Array<{ value: string; label: string }> };
  seo: { title: string; body: string };
  form: {
    title: string; body: string;
    fields: { name: string; company: string; country: string; email: string; phone: string; product: string; quantity: string; delivery: string; message: string };
    productOptions: Record<QuoteProduct, string>;
    quantityOptions: Record<QuoteQuantity, string>;
    deliveryOptions: Record<QuoteDelivery, string>;
    selectPlaceholder: string; privacyNotice: string; privacyLink: string;
    submit: string; pending: string; success: string; error: string; errorValidation: string; errorDatabase: string; errorEmail: string; errorCaptcha: string; errorRateLimit: string;
  };
  faq: { title: string; items: Array<{ question: string; answer: string }> };
  withdrawal: {
    title: string; intro: string;
    fields: { name: string; email: string; date: string; items: string };
    submit: string; returns: string; success: string; error: string; privacy: string;
    receiptTitle: string; receiptDate: string;
  };
  footer: { tagline: string; rights: string; legal: string; privacy: string };
  about: {
    eyebrow: string; title: string; sub: string;
    storyEyebrow: string; storyTitle: string; storyP1: string; storyP2: string;
    mission: string;
    valuesEyebrow: string; valuesTitle: string; values: Array<{ title: string; body: string }>;
    ctaTitle: string; ctaSub: string;
  };
};
