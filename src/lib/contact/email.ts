import { z } from "zod";
import type { ContactData } from "./schema";

export interface MailerConfig {
  apiKey: string;
  to: string;
  /** Optional copies (CONTACT_CC_EMAIL, comma separated). */
  cc: string[];
  from: string;
}

const emailAddress = z.email();

/** Parses a comma/semicolon separated list, keeping valid, unique addresses not equal to `to`. */
export function parseCcList(value: string | undefined, to: string): string[] {
  const seen = new Set([to.toLowerCase()]);
  const list: string[] = [];
  for (const raw of (value ?? "").split(/[,;]/)) {
    const address = raw.trim();
    const key = address.toLowerCase();
    if (!emailAddress.safeParse(address).success || seen.has(key)) continue;
    seen.add(key);
    list.push(address);
  }
  return list;
}

export function readMailerConfig(env: Record<string, string | undefined>): MailerConfig | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  const to = env.CONTACT_TO_EMAIL?.trim();
  const from = env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) return null;
  return { apiKey, to, cc: parseCcList(env.CONTACT_CC_EMAIL, to), from };
}

const escapeMap: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => escapeMap[char]!);
}

/** Strips CR/LF so user input can never inject extra headers into the subject. */
export function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export interface ContactEmail {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}

export function buildContactEmail(data: ContactData, locale: string): ContactEmail {
  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Company", data.company || "—"],
    ["Email", data.email],
    ["Project type", data.projectType],
    ["Budget", data.budget || "—"],
    ["Locale", locale],
  ];

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", data.message].join("\n");
  const html = [
    "<table>",
    ...rows.map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`),
    "</table>",
    `<p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
  ].join("");

  return {
    subject: sanitizeHeader(
      `New inquiry — ${data.name}${data.company ? ` (${data.company})` : ""}`,
    ),
    text,
    html,
    replyTo: data.email,
  };
}

export type SendEmail = (
  config: MailerConfig,
  email: ContactEmail,
) => Promise<{ ok: true } | { ok: false; error: string }>;

export const sendWithResend: SendEmail = async (config, email) => {
  const { Resend } = await import("resend");
  const resend = new Resend(config.apiKey);
  const { error } = await resend.emails.send({
    from: config.from,
    to: [config.to],
    ...(config.cc.length > 0 && { cc: config.cc }),
    replyTo: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
  return error ? { ok: false, error: error.message } : { ok: true };
};
