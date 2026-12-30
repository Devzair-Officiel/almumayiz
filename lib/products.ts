import type { Dictionary } from "./i18n/types";

export type ProductRange = "bandeau" | "crochet";

export const products = [
  { slug: "chechia-bandeau-bleu-marine", range: "bandeau", image: "/images/products/chechia-bandeau-bleu-marine.webp" },
  { slug: "chechia-crochet-beige", range: "crochet", image: "/images/products/chechia-crochet-beige.webp" },
  { slug: "chechia-bandeau-beige-noir", range: "bandeau", image: "/images/products/chechia-bandeau-beige-noir.webp" },
  { slug: "chechia-crochet-marine", range: "crochet", image: "/images/products/chechia-crochet-marine.webp" },
  { slug: "chechia-bandeau-bordeaux", range: "bandeau", image: "/images/products/chechia-bandeau-bordeaux.webp" },
  { slug: "chechia-crochet-noir", range: "crochet", image: "/images/products/chechia-crochet-noir.webp" },
  { slug: "chechia-bandeau-blanc", range: "bandeau", image: "/images/products/chechia-bandeau-blanc.webp" },
  { slug: "chechia-crochet-olive", range: "crochet", image: "/images/products/chechia-crochet-olive.webp" },
  { slug: "chechia-bandeau-olive-noir", range: "bandeau", image: "/images/products/chechia-bandeau-olive-noir.webp" },
  { slug: "chechia-crochet-taupe", range: "crochet", image: "/images/products/chechia-crochet-taupe.webp" },
  { slug: "chechia-bandeau-blanc-beige", range: "bandeau", image: "/images/products/chechia-bandeau-blanc-beige.webp" },
  { slug: "chechia-crochet-marron", range: "crochet", image: "/images/products/chechia-crochet-marron.webp" },
  { slug: "chechia-bandeau-gris-clair", range: "bandeau", image: "/images/products/chechia-bandeau-gris-clair.webp" },
  { slug: "chechia-crochet-blanc", range: "crochet", image: "/images/products/chechia-crochet-blanc.webp" },
  { slug: "chechia-bandeau-anthracite", range: "bandeau", image: "/images/products/chechia-bandeau-anthracite.webp" },
  { slug: "chechia-bandeau-noir-uni", range: "bandeau", image: "/images/products/chechia-bandeau-noir-uni.webp" },
  { slug: "chechia-bandeau-blanc-noir", range: "bandeau", image: "/images/products/chechia-bandeau-blanc-noir.webp" },
  { slug: "chechia-bandeau-ecru", range: "bandeau", image: "/images/products/chechia-bandeau-ecru.webp" },
  { slug: "chechia-bandeau-olive-anthracite", range: "bandeau", image: "/images/products/chechia-bandeau-olive-anthracite.webp" },
  { slug: "chechia-bandeau-noir-brode", range: "bandeau", image: "/images/products/chechia-bandeau-noir-brode.webp" },
] as const satisfies ReadonlyArray<{ slug: string; range: ProductRange; image: string }>;

export type Product = (typeof products)[number];
export type ProductSlug = Product["slug"];

export function getProductAlt(product: Product, copy: Dictionary["products"]) {
  return copy.alts[product.range].replace("{name}", copy.names[product.slug]);
}
