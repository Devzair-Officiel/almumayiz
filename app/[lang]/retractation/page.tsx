import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-page";
import { WithdrawalForm } from "@/components/withdrawal-form";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getLegalDetails } from "@/lib/legal";
import type { Metadata } from "next";

// Lit LEGAL_EMAIL et TURNSTILE_SITE_KEY à l'exécution, pas au moment du build.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: (await getDictionary(lang)).withdrawal.title,
    alternates: { canonical: `/${lang}/retractation` },
    robots: { index: false, follow: true },
  };
}

export default async function WithdrawalPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { withdrawal, form } = await getDictionary(lang);
  return <LegalPage locale={lang} title={withdrawal.title}>
    <section><p>{withdrawal.intro}</p></section>
    <WithdrawalForm
      locale={lang}
      copy={withdrawal}
      formCopy={{ pending: form.pending, privacyLink: form.privacyLink, errorValidation: form.errorValidation, errorCaptcha: form.errorCaptcha, errorRateLimit: form.errorRateLimit }}
      contactEmail={getLegalDetails().email}
      turnstileSiteKey={process.env.TURNSTILE_SITE_KEY ?? "1x00000000000000000000AA"}
    />
  </LegalPage>;
}
