import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";

const SEND_FAILED =
  "We couldn't send your message. Please try again, or email us at musab@prepeak.ai.";

const toText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end();

  // The name also goes into the subject line, which must not contain line breaks.
  const name = toText(req.body?.name).replace(/\s+/g, " ");
  const company = toText(req.body?.company);
  const email = toText(req.body?.email);
  const message = toText(req.body?.message);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please enter your name, a valid email and a message." });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  if (!RESEND_API_KEY) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return res.status(500).json({ error: SEND_FAILED });
  }

  const resend = new Resend(RESEND_API_KEY);

  try {
    // Resend reports a rejected email in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: "contact@updates.prepeak.ai",
      to: "musab@prepeak.ai",
      subject: `New Contact Form Submission from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family:sans-serif">
          <h2>New Contact Request</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Company:</strong> ${escapeHtml(company) || "—"}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message)}</p>
        </div>
      `,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact form: email was not sent.", err);
    return res.status(502).json({ error: SEND_FAILED });
  }
}
