"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { LanguageLinks } from "@/components/language-links";
import { LogoMark } from "@/components/logo";
import type { Locale } from "@/lib/i18n/types";

type MobileMenuProps = {
  locale: Locale;
  links: Array<{ href: string; label: string }>;
  quote: { href: string; label: string };
  labels: { menu: string; open: string; close: string };
};

/** Tiroir : <dialog> modal, donc Échap, focus et page inerte sont gérés par le navigateur. */
export function MobileMenu({ locale, links, quote, labels }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  const close = () => dialogRef.current?.close();

  // Un dialogue modal laisse la touche Tab sortir vers la barre du navigateur : on boucle dans le tiroir.
  function keepFocus(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const targets = event.currentTarget.querySelectorAll<HTMLElement>("a, button");
    const edge = event.shiftKey ? targets[0] : targets[targets.length - 1];
    if (document.activeElement !== edge) return;
    event.preventDefault();
    (event.shiftKey ? targets[targets.length - 1] : targets[0]).focus();
  }

  return (
    <>
      <button type="button" className="burger" aria-label={labels.open} aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      <dialog
        ref={dialogRef}
        className="drawer"
        aria-label={labels.menu}
        onClose={() => setOpen(false)}
        onKeyDown={keepFocus}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div className="drawer-inner">
          <div className="drawer-head">
            <LogoMark />
            <button type="button" className="burger" aria-label={labels.close} onClick={close}>
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <nav aria-label={labels.menu}>
            {links.map((link) => <Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}
          </nav>
          <LanguageLinks locale={locale} />
          <Link className="button button-primary" href={quote.href} onClick={close}>{quote.label}</Link>
        </div>
      </dialog>
    </>
  );
}
