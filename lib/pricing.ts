import type { Locale } from "./i18n/types";

/**
 * Source unique des tarifs du site (prix TTC) : le tableau de l'accueil, les textes
 * et les données structurées lisent tous ces valeurs. Un prix ne se change qu'ici.
 */
export type Currency = "EUR" | "EGP";
type Tier = { quantity: number; unit: number };

/** Gros, Europe et Amérique : transport en plus. */
export const europeWholesale = {
  currency: "EUR",
  tiers: [
    { quantity: 50, unit: 2.4 },
    { quantity: 100, unit: 2.1 },
    { quantity: 200, unit: 1.9 },
    { quantity: 500, unit: 1.8 },
    { quantity: 1000, unit: 1.7 },
  ],
} as const satisfies { currency: Currency; tiers: readonly Tier[] };

/** Gros, retrait au Caire : sans frais de livraison. */
export const cairoWholesale = {
  currency: "EGP",
  tiers: [
    { quantity: 100, unit: 90 },
    { quantity: 250, unit: 75 },
    { quantity: 500, unit: 65 },
    { quantity: 1000, unit: 60 },
  ],
} as const satisfies { currency: Currency; tiers: readonly Tier[] };

/** Livraison d'une commande de gros en France, selon la quantité. */
export const franceWholesaleDelivery = { minQuantity: 50, maxQuantity: 500, min: 5, max: 20 };

/** Détail, France uniquement. */
export const retail = {
  delivery: 5,
  tiers: [
    { min: 1, max: 9, unit: 5 },
    { min: 10, max: 49, unit: 3.5 },
  ],
} as const;

const units = europeWholesale.tiers.map((tier) => tier.unit);
export const europeWholesaleRange = { low: Math.min(...units), high: Math.max(...units), count: units.length };

const numberLocales: Record<Locale, string> = { fr: "fr-FR", en: "en-GB", ar: "ar-EG-u-nu-latn" };

export function formatNumber(value: number, locale: Locale, decimals = 0) {
  return value.toLocaleString(numberLocales[locale], { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** « 2,40 € », « 120 € », « 90 EGP » : les centimes n'apparaissent que s'il y en a. */
export function formatPrice(amount: number, currency: Currency, locale: Locale) {
  const number = formatNumber(amount, locale, Number.isInteger(amount) ? 0 : 2);
  if (locale === "ar") return `${number}\u00a0${currency === "EUR" ? "يورو" : "ج.م"}`;
  if (locale === "en") return currency === "EUR" ? `€${number}` : `EGP\u00a0${number}`;
  return `${number}\u00a0${currency === "EUR" ? "€" : "EGP"}`;
}

export type TierRow = { quantity: number; unit: string; total: string; discount: string | null };

/** Lignes prêtes à afficher. Calcul en centimes pour éviter les erreurs d'arrondi. */
export function getTierRows({ currency, tiers }: { currency: Currency; tiers: readonly Tier[] }, locale: Locale): TierRow[] {
  const cents = (value: number) => Math.round(value * 100);
  const reference = cents(tiers[0].unit);
  return tiers.map(({ quantity, unit }) => {
    const percent = Math.round(((reference - cents(unit)) * 100) / reference);
    return {
      quantity,
      unit: formatPrice(unit, currency, locale),
      total: formatPrice((cents(unit) * quantity) / 100, currency, locale),
      discount: percent ? `−${percent}${locale === "fr" ? "\u00a0" : ""}%` : null,
    };
  });
}

/** Réponse à « vend aux particuliers ? », commune aux pages françaises grossiste et fabricant. */
export const frenchRetailAnswer = () => withPrices(
  "Oui, en France : {retailSingle} la pièce de 1 à 9 pièces, {retailFrom} de 10 à 49, livraison {retailDelivery}. Commande par WhatsApp ou par le formulaire.",
  "fr",
);

/** Remplace {wholesaleFrom}, {retailDelivery}… dans un texte par les prix ci-dessus. */
export function withPrices(text: string, locale: Locale) {
  const euros = (amount: number) => formatPrice(amount, "EUR", locale);
  const values: Record<string, string> = {
    wholesaleFrom: euros(europeWholesaleRange.low),
    wholesaleTo: euros(europeWholesaleRange.high),
    retailFrom: euros(retail.tiers[1].unit),
    retailSingle: euros(retail.tiers[0].unit),
    retailDelivery: euros(retail.delivery),
    deliveryMin: euros(franceWholesaleDelivery.min),
    deliveryMinNumber: formatNumber(franceWholesaleDelivery.min, locale),
    deliveryMax: euros(franceWholesaleDelivery.max),
    deliveryMinQuantity: formatNumber(franceWholesaleDelivery.minQuantity, locale),
    deliveryMaxQuantity: formatNumber(franceWholesaleDelivery.maxQuantity, locale),
  };
  return text.replace(/\{(\w+)\}/g, (token, key: string) => values[key] ?? token);
}
