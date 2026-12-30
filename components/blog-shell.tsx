import Image from "next/image";
import Link from "next/link";
import { blogCopy } from "@/lib/blog-copy";
import type { Locale } from "@/lib/i18n";

export function ArticleCard({
  article,
  locale,
}: {
  article: {
    slug: string;
    title: string;
    excerpt: string;
    coverImage: string | null;
    publishedAt: Date | null;
    content: string;
  };
  locale: Locale;
}) {
  const t = blogCopy[locale];
  const articleUrl = `/${locale}/blog/${article.slug}`;
  const dateLocale = locale === "ar" ? "ar-EG" : locale;
  return (
    <article className="article-card">
      <Link href={articleUrl} className="article-card-image">
        {article.coverImage
          ? <Image src={article.coverImage} fill sizes="(max-width: 780px) 100vw, 40vw" alt={article.title} />
          : <span>AL-MUMAYYIZ</span>
        }
      </Link>
      <div className="article-card-body">
        <time dateTime={article.publishedAt?.toISOString()}>
          {article.publishedAt?.toLocaleDateString(dateLocale, { dateStyle: "long" })}
        </time>
        <h2>
          <Link href={articleUrl}>{article.title}</Link>
        </h2>
        <p>{article.excerpt}</p>
        <Link className="article-read" href={articleUrl}>{t.read} →</Link>
      </div>
    </article>
  );
}
