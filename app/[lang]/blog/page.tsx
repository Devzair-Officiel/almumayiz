import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/blog-shell";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { listPublishedArticles } from "@/lib/articles";
import { blogCopy } from "@/lib/blog-copy";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const siteUrl = getSiteUrl();
  const t = blogCopy[lang];
  return {
    title: `${t.blog} | AL-MUMAYYIZ`,
    description: t.intro,
    alternates: {
      canonical: `${siteUrl}/${lang}/blog`,
      languages: {
        fr: `${siteUrl}/fr/blog`,
        en: `${siteUrl}/en/blog`,
        ar: `${siteUrl}/ar/blog`,
        "x-default": `${siteUrl}/fr/blog`,
      },
    },
    openGraph: {
      title: `${t.blog} | AL-MUMAYYIZ`,
      description: t.intro,
      type: "website",
      url: `${siteUrl}/${lang}/blog`,
      images: [{ url: `${siteUrl}/images/brand/og-default.jpg`, alt: "AL-MUMAYYIZ" }],
    },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const articles = await listPublishedArticles(lang);
  const t = blogCopy[lang];
  const copy = await getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} copy={copy} />
      <main>
        <section className="blog-hero">
          <div className="page-shell">
            <p className="eyebrow">AL-MUMAYYIZ · {t.blog}</p>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>
        </section>
        <section className="blog-list page-shell">
          {articles.length
            ? articles.map((article) => (
                <ArticleCard key={article.id} article={article} locale={lang} />
              ))
            : (
                <div className="blog-empty">
                  <h2>{t.empty}</h2>
                  <p>{t.intro}</p>
                </div>
              )
          }
        </section>
      </main>
      <SiteFooter locale={lang} copy={copy} />
    </>
  );
}
