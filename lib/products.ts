import type { Dictionary } from "./i18n/types";

export const products = [
  { slug: "chechia-bandeau-bleu-marine", image: "/images/products/chechia-bandeau-bleu-marine.webp" },
  { slug: "chechia-bandeau-beige-noir", image: "/images/products/chechia-bandeau-beige-noir.webp" },
  { slug: "chechia-bandeau-noir-blanc", image: "/images/products/chechia-bandeau-noir-blanc.webp" },
  { slug: "chechia-bandeau-bordeaux", image: "/images/products/chechia-bandeau-bordeaux.webp" },
  { slug: "chechia-bandeau-blanc", image: "/images/products/chechia-bandeau-blanc.webp" },
  { slug: "chechia-bandeau-gris-noir", image: "/images/products/chechia-bandeau-gris-noir.webp" },
  { slug: "chechia-bandeau-olive-noir", image: "/images/products/chechia-bandeau-olive-noir.webp" },
  { slug: "chechia-bandeau-blanc-beige", image: "/images/products/chechia-bandeau-blanc-beige.webp" },
  { slug: "chechia-bandeau-noir-brode", image: "/images/products/chechia-bandeau-noir-brode.webp" },
  { slug: "chechia-bandeau-gris-clair", image: "/images/products/chechia-bandeau-gris-clair.webp" },
  { slug: "chechia-bandeau-marine-uni", image: "/images/products/chechia-bandeau-marine-uni.webp" },
  { slug: "chechia-bandeau-anthracite", image: "/images/products/chechia-bandeau-anthracite.webp" },
  { slug: "chechia-bandeau-blanc-noir", image: "/images/products/chechia-bandeau-blanc-noir.webp" },
  { slug: "chechia-bandeau-olive-anthracite", image: "/images/products/chechia-bandeau-olive-anthracite.webp" },
  { slug: "chechia-bandeau-noir-uni", image: "/images/products/chechia-bandeau-noir-uni.webp" },
  { slug: "chechia-bandeau-ecru", image: "/images/products/chechia-bandeau-ecru.webp" },
] as const;

export type Product = (typeof products)[number];
export type ProductSlug = Product["slug"];

export function getProductAlt(product: Product, copy: Dictionary["products"]) {
  return copy.alt.replace("{name}", copy.names[product.slug]);
}
