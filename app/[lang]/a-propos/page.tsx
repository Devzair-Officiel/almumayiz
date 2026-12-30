import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import "../../about.css";
import { SiteFooter, SiteHeader, WHATSAPP_URL } from "@/components/site-shell";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const siteUrl = getSiteUrl();
  const copy = await getDictionary(lang);
  return {
    title: `${copy.about.title} | AL-MUMAYYIZ`,
    description: copy.about.sub,
    alternates: {
      canonical: `${siteUrl}/${lang}/a-propos`,
      languages: {
        fr: `${siteUrl}/fr/a-propos`,
        en: `${siteUrl}/en/a-propos`,
        ar: `${siteUrl}/ar/a-propos`,
        "x-default": `${siteUrl}/fr/a-propos`,
      },
    },
    openGraph: {
      title: `${copy.about.title} | AL-MUMAYYIZ`,
      description: copy.about.sub,
      type: "website",
      url: `${siteUrl}/${lang}/a-propos`,
      images: [{ url: `${siteUrl}/images/factory/usine-a-propos.webp`, alt: copy.about.title }],
    },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = await getDictionary(lang);
  const t = copy.about;

  return (
    <>
      <SiteHeader locale={lang} copy={copy} />
      <main>
        <section className="about-hero">
          <div className="page-shell">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p>{t.sub}</p>
          </div>
        </section>

        <section className="section story">
          <div className="page-shell story-grid">
            <div className="story-copy">
              <p className="eyebrow">{t.storyEyebrow}</p>
              <h2>{t.storyTitle}</h2>
              <p>{t.storyP1}</p>
              <p>{t.storyP2}</p>
            </div>
            <div className="story-image">
              <Image src="/images/factory/usine-a-propos.webp" fill sizes="(max-width: 900px) 100vw, 50vw" alt={t.storyTitle} />
            </div>
          </div>
        </section>

        <section className="mission-quote">
          <div className="page-shell">
            <span>“</span>
            <p>{t.mission}</p>
          </div>
        </section>

        <section className="section why">
          <div className="page-shell">
            <p className="eyebrow">{t.valuesEyebrow}</p>
            <h2>{t.valuesTitle}</h2>
            <div className="feature-grid">
              {t.values.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-stats">
          <div className="page-shell factory-stats">
            {copy.factory.stats.map((stat) => (
              <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>
            ))}
          </div>
        </section>

        <section className="about-cta">
          <div className="page-shell">
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaSub}</p>
            <div className="hero-actions with-whatsapp">
              <a className="button button-primary" href={`/${lang}#contact`}><span className="label-long">{copy.hero.quote}</span><span className="label-short">{copy.hero.quoteShort}</span></a>
              <a className="button button-outline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{copy.hero.whatsapp}<span className="arrow" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={lang} copy={copy} />
    </>
  );
}
