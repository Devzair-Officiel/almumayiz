import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getDictionary, type Locale } from "@/lib/i18n";

export async function LegalPage({ locale, title, updated, children }: { locale: Locale; title: string; updated?: string; children: React.ReactNode }) {
  const copy = await getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} copy={copy} />
      <main className="legal-content page-shell">
        <Link className="legal-back" href={`/${locale}`}>{locale === "ar" ? "→ العودة إلى الموقع" : locale === "en" ? "← Back to website" : "← Retour au site"}</Link>
        <p className="eyebrow">AL-MUMAYYIZ</p>
        <h1>{title}</h1>
        {updated && <p className="legal-updated">{updated}</p>}
        {children}
      </main>
      <SiteFooter locale={locale} copy={copy} />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}
