"use server";

import prisma from "@/lib/prisma";
import { isLocale } from "@/lib/i18n";
import fr from "@/lib/i18n/fr";
import { sendQuoteEmail, sendWithdrawalEmails } from "@/lib/mailer";
import { verifyTurnstile } from "@/lib/turnstile";
import { consumeRateLimit } from "@/lib/rate-limit";
import { validateWithdrawal, type Withdrawal, type WithdrawalField } from "@/lib/withdrawal";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";

export type QuoteFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "product" | "quantity" | "delivery", string>>;
};

export type WithdrawalFormState = {
  status: "idle" | "success" | "error";
  message?: "rate_limit" | "captcha" | "failed";
  errors?: WithdrawalField[];
  /** Saisie à réafficher après une erreur : React vide le formulaire à chaque réponse. */
  values?: Withdrawal;
};

const value = (formData: FormData, key: string, maxLength: number) =>
  String(formData.get(key) ?? "").trim().slice(0, maxLength);

/** Renvoie le libellé français d'un choix de la liste, ou undefined si la valeur reçue n'en fait pas partie. */
const choice = (formData: FormData, key: string, options: Record<string, string>) => {
  const selected = value(formData, key, 40);
  return Object.hasOwn(options, selected) ? options[selected] : undefined;
};

/** Adresse IP du visiteur et empreintes utilisées comme clés de limitation de débit. */
async function identify(email: string) {
  const requestHeaders = await headers();
  const remoteIp = requestHeaders.get("cf-connecting-ip")
    ?? requestHeaders.get("x-real-ip")
    ?? requestHeaders.get("x-forwarded-for")?.split(",").at(-1)?.trim()
    ?? "unknown";
  const hashSecret = process.env.RATE_LIMIT_SECRET ?? process.env.SMTP_PASSWORD ?? "local-development";
  const ipHash = createHmac("sha256", hashSecret).update(remoteIp).digest("hex");
  const emailHash = createHmac("sha256", hashSecret).update(email).digest("hex");
  return { remoteIp: remoteIp === "unknown" ? undefined : remoteIp, ipHash, emailHash };
}

export async function createQuoteRequest(
  _previousState: QuoteFormState,
  formData: FormData,
): Promise<QuoteFormState> {
  // Bots tend to fill hidden fields. Return success without writing anything.
  if (value(formData, "website", 200)) return { status: "success" };

  const name = value(formData, "name", 120);
  const email = value(formData, "email", 180).toLowerCase();
  const product = choice(formData, "product", fr.form.productOptions);
  const quantity = choice(formData, "quantity", fr.form.quantityOptions);
  const delivery = choice(formData, "delivery", fr.form.deliveryOptions);
  const errors: QuoteFormState["errors"] = {};

  if (name.length < 2) errors.name = "required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "invalid";
  if (!product) errors.product = "required";
  if (!quantity) errors.quantity = "required";
  if (!delivery) errors.delivery = "required";

  if (!product || !quantity || !delivery || Object.keys(errors).length) return { status: "error", errors };

  const rawLocale = value(formData, "locale", 5);
  const locale = isLocale(rawLocale) ? rawLocale : "fr";
  const { remoteIp, ipHash, emailHash } = await identify(email);
  try {
    const ipAllowed = await consumeRateLimit(`quote:ip15:${ipHash}`, 10, 15 * 60);
    const emailAllowed = ipAllowed
      ? await consumeRateLimit(`quote:email60:${emailHash}`, 5, 60 * 60)
      : false;
    if (!ipAllowed || !emailAllowed) return { status: "error", message: "rate_limit" };
  } catch (error) {
    console.error("Unable to apply quote rate limit", error);
    return { status: "error", message: "database" };
  }
  const turnstileToken = value(formData, "cf-turnstile-response", 2048);
  if (!await verifyTurnstile(turnstileToken, remoteIp)) {
    return { status: "error", message: "captcha" };
  }

  try {
    const quote = await prisma.quoteRequest.create({
      data: {
        name,
        email,
        ipHash,
        quantity,
        delivery,
        locale,
        company: value(formData, "company", 160) || null,
        country: value(formData, "country", 100) || null,
        phone: value(formData, "phone", 80) || null,
        product,
        message: value(formData, "message", 3000) || null,
      },
    });

    try {
      await sendQuoteEmail(quote);
      await prisma.quoteRequest.update({
        where: { id: quote.id },
        data: { status: "EMAILED" },
      });
    } catch (error) {
      await prisma.quoteRequest.update({
        where: { id: quote.id },
        data: { status: "EMAIL_FAILED" },
      });
      console.error("Unable to email quote request", error);
      return { status: "error", message: "email" };
    }

    return { status: "success" };
  } catch (error) {
    console.error("Unable to save quote request", error);
    return { status: "error", message: "database" };
  }
}

/** Rétractation d'un particulier : transmise par e-mail uniquement, rien n'est enregistré. */
export async function createWithdrawal(
  _previousState: WithdrawalFormState,
  formData: FormData,
): Promise<WithdrawalFormState> {
  if (value(formData, "website", 200)) return { status: "success" };

  // Le navigateur envoie les retours à la ligne en CRLF mais n'en compte qu'un caractère.
  const read = (key: WithdrawalField) => String(formData.get(key) ?? "").replace(/\r\n?/g, "\n").trim();
  const values: Withdrawal = {
    name: read("name").replace(/\s+/g, " "),
    email: read("email").toLowerCase(),
    date: read("date"),
    items: read("items"),
  };
  const errors = validateWithdrawal(values);
  if (errors.length) return { status: "error", errors, values };

  const rawLocale = value(formData, "locale", 5);
  const locale = isLocale(rawLocale) ? rawLocale : "fr";
  const { remoteIp, ipHash, emailHash } = await identify(values.email);

  try {
    const allowed = await consumeRateLimit(`withdraw:ip15:${ipHash}`, 5, 15 * 60)
      && await consumeRateLimit(`withdraw:email60:${emailHash}`, 3, 60 * 60);
    if (!allowed) return { status: "error", message: "rate_limit", values };

    if (!await verifyTurnstile(value(formData, "cf-turnstile-response", 2048), remoteIp)) {
      return { status: "error", message: "captcha", values };
    }

    await sendWithdrawalEmails(values, locale);
    return { status: "success" };
  } catch (error) {
    console.error("Unable to send withdrawal", error);
    return { status: "error", message: "failed", values };
  }
}
