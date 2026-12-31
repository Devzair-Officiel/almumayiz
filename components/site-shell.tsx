import Image from "next/image";
import Link from "next/link";
import { type Dictionary, type Locale } from "@/lib/i18n";
import { LanguageLinks } from "@/components/language-links";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";

export { LanguageLinks };
export const WHATSAPP_URL = process.env.WHATSAPP_URL ?? "https://wa.me/33761305011";
export const WHATSAPP_DISPLAY = process.env.WHATSAPP_DISPLAY ?? "+33 7 61 30 50 11";

type ShellProps = { locale: Locale; copy: Dictionary };

function getLinks({ locale, copy: { nav } }: ShellProps) {
  return [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}#collection`, label: nav.collection },
    { href: `/${locale}#tarifs`, label: nav.wholesale },
    { href: `/${locale}#detail`, label: nav.retail },
    ...(locale === "fr" ? [
      { href: "/fr/grossiste-chechia", label: "Grossiste chéchia" },
      { href: "/fr/fabricant-chechia", label: "Fabricant chéchia" },
    ] : []),
    { href: `/${locale}/a-propos`, label: nav.about },
    { href: `/${locale}/blog`, label: nav.blog },
  ];
}

export function SiteHeader({ locale, copy }: ShellProps) {
  const links = getLinks({ locale, copy });
  const quote = { href: `/${locale}#contact`, label: copy.nav.quote };
  return (
    <>
      <div className="topbar">
        {copy.topbar.map((item) => <span key={item}>{item}</span>)}
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
      <header className="site-header">
        <Link href={`/${locale}`} aria-label="AL-MUMAYYIZ" className="brand-link"><Logo /></Link>
        <nav className="desktop-nav" aria-label={copy.nav.menu}>
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="header-actions">
          <LanguageLinks locale={locale} />
          <Link className="button button-dark" href={quote.href}>{quote.label}</Link>
        </div>
        <MobileMenu locale={locale} links={links} quote={quote} labels={{ menu: copy.nav.menu, open: copy.nav.openMenu, close: copy.nav.closeMenu }} />
      </header>
    </>
  );
}

export function SiteFooter({ locale, copy }: ShellProps) {
  const navTitle = locale === "ar" ? "روابط" : "Navigation";
  const contactTitle = locale === "ar" ? "تواصل معنا" : "Contact";
  const legalTitle = locale === "ar" ? "قانوني" : locale === "en" ? "Legal" : "Informations légales";
  return (
    <>
      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div>
            <Image src="/images/brand/logo-ivoire.webp" width={640} height={461} alt="AL-MUMAYYIZ المميز" sizes="220px" />
            <p>{copy.footer.tagline}</p>
            <div className="footer-made-badge">★ Made in Egypt</div>
          </div>
          <div>
            <p className="footer-col-title">{navTitle}</p>
            <div className="footer-links">
              {getLinks({ locale, copy }).map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            </div>
          </div>
          <div>
            <p className="footer-col-title">{contactTitle}</p>
            <div className="footer-links">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp · <bdi>{WHATSAPP_DISPLAY}</bdi></a>
              <Link href={`/${locale}#contact`}>{copy.nav.quote}</Link>
            </div>
          </div>
          <div>
            <p className="footer-col-title">{legalTitle}</p>
            <div className="footer-links">
              <Link href={`/${locale}/mentions-legales`}>{copy.footer.legal}</Link>
              <Link href={`/${locale}/confidentialite`}>{copy.footer.privacy}</Link>
              <Link href={`/${locale}/retractation`}>{copy.withdrawal.title}</Link>
            </div>
            <LanguageLinks locale={locale} />
          </div>
        </div>
        <div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} AL-MUMAYYIZ. {copy.footer.rights}</span><a href="https://devzair.com" target="_blank" rel="noreferrer">devzair</a></div>
      </footer>
      <nav className="mobile-bar" aria-label={copy.nav.quickActions}>
        <Link className="button button-outline" href={`/${locale}#tarifs`}>{copy.nav.barWholesale}</Link>
        <Link className="button button-outline" href={`/${locale}#detail`}>{copy.nav.barRetail}</Link>
        <a className="button button-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
      </nav>
    </>
  );
}
