"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";
import type { Locale } from "@/lib/i18n";

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, string>) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window { turnstile?: Turnstile }
}

/**
 * Le script Cloudflare n'est chargé qu'une fois : le widget est donc affiché à chaque
 * montage, sinon il manque quand on arrive sur la page par un lien interne.
 * Un jeton ne sert qu'une fois : il est renouvelé à chaque réponse du serveur (`result`).
 */
export function TurnstileWidget({ siteKey, locale, result }: { siteKey: string; locale: Locale; result: { status: string } }) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  const show = useCallback(() => {
    if (!container.current || widgetId.current || !window.turnstile) return;
    widgetId.current = window.turnstile.render(container.current, { sitekey: siteKey, theme: "light", size: "flexible", language: locale });
  }, [siteKey, locale]);

  useEffect(() => {
    show();
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [show]);

  useEffect(() => {
    if (result.status !== "idle" && widgetId.current) window.turnstile?.reset(widgetId.current);
  }, [result]);

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" onReady={show} />
      <div className="turnstile-wrap"><div ref={container} /></div>
    </>
  );
}
