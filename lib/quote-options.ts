/** Choix du formulaire, partagés par l'affichage et le contrôle côté serveur. Libellés dans lib/i18n. */
export const quoteProducts = ["band", "crochet", "mixed"] as const;
export const quoteQuantities = ["1-9", "10-49", "50", "100", "200", "250", "500", "1000", "1000+"] as const;
export const quoteDeliveries = ["france", "europe-americas", "cairo", "africa-middle-east"] as const;

export type QuoteProduct = (typeof quoteProducts)[number];
export type QuoteQuantity = (typeof quoteQuantities)[number];
export type QuoteDelivery = (typeof quoteDeliveries)[number];
