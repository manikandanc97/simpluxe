import "server-only";

import nodemailer from "nodemailer";
import { createLeadEmail, type Enquiry } from "@/lib/data/lead-emails";

function normalizeRecipients(list: Array<string | { address: string }> | undefined) {
  return (list ?? []).map((entry) =>
    (typeof entry === "string" ? entry : entry.address).trim().toLowerCase()
  );
}

function zohoConfiguration() {
  const port = Number(process.env.ZOHO_SMTP_PORT?.trim() || "465");
  return {
    host: process.env.ZOHO_SMTP_HOST?.trim(),
    port: Number.isInteger(port) && port > 0 ? port : 465,
    user: process.env.ZOHO_SMTP_USER?.trim(),
    password: process.env.ZOHO_SMTP_PASSWORD?.trim(),
    teamTo: process.env.ZOHO_TEAM_EMAIL?.trim(),
  };
}

export async function sendTeamEnquiry(lead: Enquiry) {
  const zoho = zohoConfiguration();
  if (!zoho.host || !zoho.user || !zoho.password || !zoho.teamTo) {
    throw new Error("Missing team email configuration");
  }

  const email = createLeadEmail(lead, "team_email", zoho.teamTo);
  const transporter = nodemailer.createTransport({
    host: zoho.host,
    port: zoho.port,
    secure: zoho.port === 465,
    requireTLS: zoho.port !== 465,
    auth: { user: zoho.user, pass: zoho.password },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  const result = await transporter.sendMail({
    from: `Simpluxe <${zoho.user}>`,
    to: zoho.teamTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
    replyTo: email.reply_to,
    headers: { "X-Simpluxe-Enquiry-ID": lead.id },
  });

  const targetRecipient = zoho.teamTo.toLowerCase();
  const acceptedRecipients = normalizeRecipients(result.accepted);
  const rejectedRecipients = normalizeRecipients(result.rejected);
  if (
    !result.messageId
    || !acceptedRecipients.includes(targetRecipient)
    || rejectedRecipients.includes(targetRecipient)
  ) {
    throw new Error("Team email was not accepted");
  }
}

export async function sendCustomerAcknowledgement(lead: Enquiry) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.LEAD_EMAIL_FROM?.trim();
  const replyTo = process.env.LEAD_REPLY_TO_EMAIL?.trim();
  if (!apiKey || !from || !replyTo) return;

  const email = createLeadEmail(lead, "customer_email", replyTo);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `lead-email/${lead.id}`,
    },
    body: JSON.stringify({
      from,
      to: [lead.email],
      subject: email.subject,
      text: email.text,
      html: email.html,
      reply_to: email.reply_to,
    }),
  });

  if (!response.ok) throw new Error(`Customer acknowledgement rejected (${response.status})`);
}
