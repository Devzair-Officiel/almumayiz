import "server-only";

import nodemailer from "nodemailer";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getLegalDetails } from "@/lib/legal";
import type { Withdrawal } from "@/lib/withdrawal";

type QuoteEmail = {
  name: string;
  company: string | null;
  country: string | null;
  email: string;
  phone: string | null;
  product: string | null;
  quantity: string;
  delivery: string | null;
  message: string | null;
  locale: string;
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);

const display = (value: string | null) => value?.trim() || "—";

function getTransporter() {
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!user || !password) {
    throw new Error("SMTP_USER and SMTP_PASSWORD must be configured");
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "ssl0.ovh.net",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: process.env.SMTP_SECURE !== "false",
    auth: { user, pass: password },
  });
}

export async function sendQuoteEmail(quote: QuoteEmail) {
  const recipient = process.env.QUOTE_RECIPIENT_EMAIL ?? "contact@al-mumayiz.com";
  const from = process.env.SMTP_FROM ?? `AL-MUMAYYIZ <${process.env.SMTP_USER}>`;
  const subject = `Nouvelle commande ou demande de devis — ${quote.name}`;
  const rows = [
    ["Nom", quote.name],
    ["Société", display(quote.company)],
    ["Pays", display(quote.country)],
    ["E-mail", quote.email],
    ["Téléphone / WhatsApp", display(quote.phone)],
    ["Produit(s)", display(quote.product)],
    ["Quantité", quote.quantity],
    ["Livraison ou retrait", display(quote.delivery)],
    ["Langue du site", quote.locale.toUpperCase()],
  ];

  const text = [
    "Nouvelle commande ou demande de devis reçue depuis al-mumayiz.com",
    "",
    ...rows.map(([label, value]) => `${label} : ${value}`),
    "",
    "Message :",
    display(quote.message),
  ].join("\n");

  const htmlRows = rows.map(([label, value]) => `
    <tr>
      <th style="padding:9px 12px;text-align:left;border-bottom:1px solid #e5dfd2;color:#536057">${escapeHtml(label)}</th>
      <td style="padding:9px 12px;border-bottom:1px solid #e5dfd2">${escapeHtml(value)}</td>
    </tr>`).join("");

  await getTransporter().sendMail({
    from,
    to: recipient,
    replyTo: quote.email,
    subject,
    text,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:680px;margin:auto;color:#172019">
        <div style="background:#15251b;color:#f7f1e5;padding:24px 28px">
          <h1 style="font-size:22px;margin:0">Nouvelle commande ou demande de devis</h1>
        </div>
        <div style="padding:24px 28px;background:#f7f1e5">
          <table style="width:100%;border-collapse:collapse;background:#fff">${htmlRows}</table>
          <h2 style="font-size:16px;margin:26px 0 8px">Message</h2>
          <p style="white-space:pre-wrap;background:#fff;padding:16px;margin:0">${escapeHtml(display(quote.message))}</p>
          <p style="font-size:12px;color:#697069;margin-top:20px">Répondez directement à cet e-mail pour contacter ${escapeHtml(quote.name)}.</p>
        </div>
      </div>`,
  });
}

/**
 * Envoie la déclaration à l'entreprise (en français), puis l'accusé de réception au client
 * (dans sa langue). Lève une erreur dès qu'un des deux envois échoue.
 */
export async function sendWithdrawalEmails(withdrawal: Withdrawal, locale: Locale) {
  const from = process.env.SMTP_FROM ?? `AL-MUMAYYIZ <${process.env.SMTP_USER}>`;
  const { address, email: contactEmail } = getLegalDetails();
  const declaredAt = new Date();
  const transporter = getTransporter();
  // Objet et non chaîne : l'adresse saisie n'est jamais interprétée comme une liste.
  const customer = { name: "", address: withdrawal.email };

  const getRows = async (language: Locale) => {
    const { withdrawal: copy, form } = await getDictionary(language);
    const dateLocale = language === "ar" ? "ar-EG-u-nu-latn" : language;
    return [
      [copy.receiptDate, `${declaredAt.toLocaleString(dateLocale, { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" })} (Europe/Paris)`],
      [copy.fields.name, withdrawal.name],
      [form.fields.email, withdrawal.email],
      [copy.fields.date, new Date(`${withdrawal.date}T00:00:00Z`).toLocaleDateString(dateLocale, { dateStyle: "long", timeZone: "UTC" })],
      [copy.fields.items, withdrawal.items],
    ];
  };

  const companyRows = [...await getRows("fr"), ["Langue du site", locale.toUpperCase()]];
  await transporter.sendMail({
    from,
    to: process.env.QUOTE_RECIPIENT_EMAIL ?? "contact@al-mumayiz.com",
    replyTo: customer,
    subject: `Rétractation — ${withdrawal.name}`,
    text: withdrawalText("Rétractation reçue depuis al-mumayiz.com", companyRows),
    html: withdrawalHtml("fr", "Rétractation d'un particulier", companyRows),
  });

  const { withdrawal: copy } = await getDictionary(locale);
  const receiptRows = await getRows(locale);
  await transporter.sendMail({
    from,
    to: customer,
    replyTo: contactEmail,
    subject: copy.receiptTitle,
    text: withdrawalText(copy.receiptTitle, receiptRows, copy.returns.replace("{address}", () => address)),
    html: withdrawalHtml(locale, copy.receiptTitle, receiptRows, escapeHtml(copy.returns).replace("{address}", () => `<bdi>${escapeHtml(address)}</bdi>`)),
  });
}

const withdrawalText = (title: string, rows: string[][], returns?: string) =>
  [title, "", ...rows.map(([label, value]) => `${label} : ${value}`), ...(returns ? ["", returns] : [])].join("\n");

/** `returnsHtml` est inséré tel quel : il doit déjà être échappé. */
function withdrawalHtml(locale: Locale, title: string, rows: string[][], returnsHtml?: string) {
  const [direction, start] = locale === "ar" ? ["rtl", "right"] : ["ltr", "left"];
  const htmlRows = rows.map(([label, value]) => `
    <tr>
      <th style="padding:9px 12px;text-align:${start};vertical-align:top;border-bottom:1px solid #e5dfd2;color:#536057">${escapeHtml(label)}</th>
      <td style="padding:9px 12px;text-align:${start};border-bottom:1px solid #e5dfd2;white-space:pre-wrap;word-break:break-word"><bdi>${escapeHtml(value)}</bdi></td>
    </tr>`).join("");
  return `
      <div lang="${locale}" dir="${direction}" style="font-family:Arial,sans-serif;max-width:680px;margin:auto;color:#172019;text-align:${start}">
        <div style="background:#15251b;color:#f7f1e5;padding:24px 28px">
          <h1 style="font-size:22px;margin:0">${escapeHtml(title)}</h1>
        </div>
        <div style="padding:24px 28px;background:#f7f1e5">
          <table style="width:100%;border-collapse:collapse;background:#fff">${htmlRows}</table>
          ${returnsHtml ? `<p style="line-height:1.6;margin:22px 0 0">${returnsHtml}</p>` : ""}
        </div>
      </div>`;
}
