"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createWithdrawal, type WithdrawalFormState } from "@/app/actions";
import { TurnstileWidget } from "@/components/turnstile-widget";
import type { Dictionary, Locale } from "@/lib/i18n";
import { WITHDRAWAL_LIMITS } from "@/lib/withdrawal";

const initialState: WithdrawalFormState = { status: "idle" };

type Props = {
  locale: Locale;
  copy: Dictionary["withdrawal"];
  formCopy: Pick<Dictionary["form"], "pending" | "privacyLink" | "errorValidation" | "errorCaptcha" | "errorRateLimit">;
  contactEmail: string;
  turnstileSiteKey: string;
};

export function WithdrawalForm({ locale, copy, formCopy, contactEmail, turnstileSiteKey }: Props) {
  const [state, formAction, pending] = useActionState(createWithdrawal, initialState);

  const field = (name: "name" | "email" | "date", type: string, autoComplete?: string) => (
    <label className="form-field">
      <span>{copy.fields[name]} *</span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        maxLength={name === "date" ? undefined : WITHDRAWAL_LIMITS[name]}
        defaultValue={state.values?.[name]}
        aria-invalid={Boolean(state.errors?.includes(name))}
      />
    </label>
  );

  const [beforeEmail, afterEmail] = copy.error.split("{email}");
  const blocked = state.message === "captcha" ? formCopy.errorCaptcha : state.message === "rate_limit" ? formCopy.errorRateLimit : "";

  return (
    <form action={formAction} className="quote-form">
      <input type="hidden" name="locale" value={locale} />
      <label className="honeypot" aria-hidden="true">
        Website<input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {field("name", "text", "name")}
      {field("email", "email", "email")}
      {field("date", "date")}
      <label className="form-field">
        <span>{copy.fields.items} *</span>
        <textarea name="items" rows={3} required maxLength={WITHDRAWAL_LIMITS.items} defaultValue={state.values?.items} aria-invalid={Boolean(state.errors?.includes("items"))} />
      </label>
      <TurnstileWidget siteKey={turnstileSiteKey} locale={locale} result={state} />
      <p className="privacy-notice">{copy.privacy} <Link href={`/${locale}/confidentialite`}>{formCopy.privacyLink}</Link>.</p>
      <button className="button button-primary submit-button" type="submit" disabled={pending}>
        {pending ? formCopy.pending : copy.submit}
      </button>
      <p className={`form-status ${state.status}`} aria-live="polite">
        {state.status === "success" && copy.success}
        {state.status === "error" && (state.errors
          ? formCopy.errorValidation
          : <>{blocked} {beforeEmail}<a href={`mailto:${contactEmail}`} dir="ltr">{contactEmail}</a>{afterEmail}</>)}
      </p>
    </form>
  );
}
