import Image from "next/image";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/components/site-shell";

const QuoteForm = dynamic(() => import("@/components/quote-form").then((m) => ({ default: m.QuoteForm })));
import { PricingTable, type PricingView } from "@/components/pricing-table";
import { ProductGallery } from "@/components/product-gallery";
import { getDictionary, isLocale, type Dictionary, type Locale } from "@/lib/i18n";
import { cairoWholesale, europeWholesale, formatNumber, formatPrice, getTierRows, retail, withPrices } from "@/lib/pricing";
import { getProductAlt, products, type ProductSlug } from "@/lib/products";
import { getSiteUrl } from "@/lib/site-url";

const HERO_SLUGS: ProductSlug[] = [
  "chechia-bandeau-beige-noir",
  "chechia-bandeau-bleu-marine",
  "chechia-bandeau-olive-anthracite",
  "chechia-bandeau-blanc-noir",
];

// "/" redirige vers "/fr" : seule cette page porte l'identité du site pour Google.
const siteIdentity = {
  name: "AL-MUMAYYIZ",
  alternateName: ["AL MUMAYIZ", "Al-Mumayiz", "Almumayyiz", "Almumayiz", "AL-MUMAYYIZ Chéchia", "المميز"],
  url: `${getSiteUrl()}/`,
};
const jsonLd = [
  { "@context": "https://schema.org", "@type": "WebSite", ...siteIdentity },
  { "@context": "https://schema.org", "@type": "Organization", ...siteIdentity },
];

function Hero({ copy }: { copy: Dictionary }) {
  const heroProducts = HERO_SLUGS.map((slug) => products.find((product) => product.slug === slug)!);
  return (
    <section className="hero" id="top">
      <div className="hero-copy page-shell">
        <div className="hero-text">
          <p className="eyebrow">{copy.hero.eyebrow}</p>
          <h1>{copy.hero.before}<em>{copy.hero.accent}</em>{copy.hero.after}</h1>
          <p className="hero-body">{copy.hero.body}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#contact">{copy.hero.quote}</a>
            <a className="button button-outline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{copy.hero.whatsapp} ↗</a>
          </div>
        </div>
        <div className="hero-art">
          <span className="hero-orbit orbit-one" /><span className="hero-orbit orbit-two" />
          <div className="hero-grid">
            {heroProducts.map((product, index) => (
              <Image
                key={product.slug}
                src={product.image}
                width={1000}
                height={1000}
                alt={getProductAlt(product, copy.products)}
                preload={index === 0}
                sizes="(max-width: 488px) calc(50vw - 20px), (max-width: 780px) 224px, (max-width: 980px) calc(25vw - 21px), 224px"
              />
            ))}
          </div>
          <span className="made-tag">MADE IN<br /><strong>EGYPT</strong></span>
        </div>
      </div>
      <div className="stats page-shell">{copy.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
    </section>
  );
}

function Products({ copy }: { copy: Dictionary }) {
  const { ranges, filterAll, filtersLabel, showAll, showLess, names } = copy.products;
  const items = products.map((product) => ({ ...product, name: names[product.slug], alt: getProductAlt(product, copy.products) }));
  return (
    <section className="section products page-shell" id="products">
      <div className="section-heading split-heading"><div><p className="eyebrow">{copy.products.eyebrow}</p><h2>{copy.products.title}</h2></div><p>{copy.products.body}</p></div>
      <ProductGallery items={items} copy={{ ranges, filterAll, filtersLabel, showAll, showLess }} />
      <div className="minimum-banner"><strong>{copy.products.minimum}</strong></div>
    </section>
  );
}

function Pricing({ locale, copy }: { locale: Locale; copy: Dictionary["pricing"] }) {
  // Tout est mis en forme côté serveur : le navigateur reçoit des textes, pas des nombres à formater.
  const rows = (zone: typeof europeWholesale | typeof cairoWholesale) => getTierRows(zone, locale).map((row) => {
    const quantity = copy.pieces.replace("{n}", formatNumber(row.quantity, locale));
    return {
      ...row,
      quantity,
      summary: copy.tierLine.replace("{quantity}", quantity).replace("{total}", row.total),
      perUnit: copy.perUnit.replace("{price}", row.unit),
    };
  });
  const { europe, cairo, quote } = copy.zones;
  const view: PricingView = {
    eyebrow: copy.eyebrow, title: copy.title, zonesLabel: copy.zonesLabel, tier: copy.tier, tierCta: copy.tierCta, columns: copy.columns,
    zones: {
      europe: { ...europe, note: withPrices(europe.note, locale), rows: rows(europeWholesale), initial: 1 },
      cairo: { ...cairo, rows: rows(cairoWholesale), initial: 0 },
      quote,
    },
  };
  return <section className="pricing" id="tarifs"><PricingTable view={view} /></section>;
}

function Retail({ locale, copy }: { locale: Locale; copy: Dictionary["retail"] }) {
  return (
    <section className="retail page-shell" id="detail">
      <div>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2>{copy.title}</h2>
        <p>{withPrices(copy.body, locale)}</p>
        <a className="button button-accent" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{copy.cta}</a>
      </div>
      <div className="retail-cards">
        {retail.tiers.map((tier, index) => (
          <div key={tier.min}>
            <p>{copy.ranges[index].replace("{min}", String(tier.min)).replace("{max}", String(tier.max))}</p>
            <strong>{formatPrice(tier.unit, "EUR", locale)}</strong>
            <span>{copy.unit}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Why({ copy }: { copy: Dictionary }) {
  return (
    <section className="section why" id="why"><div className="page-shell"><p className="eyebrow">{copy.why.eyebrow}</p><h2>{copy.why.title}</h2>
      <div className="feature-grid feature-grid-five">{copy.why.items.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </div></section>
  );
}

function Factory({ copy }: { copy: Dictionary }) {
  return (
    <section className="section factory" id="factory"><div className="page-shell factory-grid">
      <div className="factory-image"><Image src="/images/factory/atelier-al-mumayyiz.webp" fill sizes="(max-width: 900px) 100vw, 50vw" alt={copy.factory.imageAlt} /></div>
      <div className="factory-copy"><p className="eyebrow">{copy.factory.eyebrow}</p><h2>{copy.factory.title}</h2><p>{copy.factory.body}</p><div className="factory-stats">{copy.factory.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></div>
    </div></section>
  );
}

function Contact({ locale, copy }: { locale: Locale; copy: Dictionary }) {
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY
    ?? "1x00000000000000000000AA";
  return (
    <section className="section contact" id="contact"><div className="page-shell contact-grid">
      <div className="contact-copy"><p className="eyebrow">B2B · AL-MUMAYYIZ</p><h2>{copy.form.title}</h2><p>{copy.form.body}</p><strong className="response-time">✓ {copy.form.response}</strong>
        <div className="direct-contact"><h3>{copy.form.direct}</h3><p>{copy.form.directBody}</p><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{copy.form.whatsapp} · <bdi>{WHATSAPP_DISPLAY}</bdi> ↗</a></div>
      </div>
      <QuoteForm locale={locale} copy={copy.form} turnstileSiteKey={turnstileSiteKey} />
    </div></section>
  );
}

function Faq({ copy }: { copy: Dictionary }) {
  return (
    <section className="section faq" id="faq"><div className="page-shell"><h2>{copy.faq.title}</h2><div className="faq-list">{copy.faq.items.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div></div></section>
  );
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = await getDictionary(lang);
  return <><SiteHeader locale={lang} copy={copy} /><main><Hero copy={copy} /><section className="markets"><div className="page-shell"><p>{copy.markets.title}</p><div>{copy.markets.items.map((market) => <span key={market}>{market}</span>)}</div></div></section><Products copy={copy} /><Pricing locale={lang} copy={copy.pricing} /><Retail locale={lang} copy={copy.retail} /><Why copy={copy} /><Factory copy={copy} /><section className="seo-block"><div className="page-shell"><h2>{copy.seo.title}</h2><p>{copy.seo.body}</p></div></section><Contact locale={lang} copy={copy} /><Faq copy={copy} /></main><SiteFooter locale={lang} copy={copy} />{lang === "fr" && jsonLd.map((item) => <script key={item["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />)}</>;
}
