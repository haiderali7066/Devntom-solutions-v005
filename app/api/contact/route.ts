import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const DEFAULT_TO = "info@devntomsolutions.com";
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipBuckets.size > 5000) {
    for (const [k, v] of ipBuckets) {
      if (v.resetAt <= now) ipBuckets.delete(k);
    }
  }
  const entry = ipBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) return true;
  entry.count += 1;
  return false;
}

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 254 || /[\r\n]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes or call +92 325 6036838." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot field: silently succeed for bots without sending mail
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanSingleLine(body.name, 120);
  const email = cleanSingleLine(body.email, 254);
  const service = cleanSingleLine(body.service, 120) || "General Enquiry";
  const phone = cleanSingleLine(body.phone, 40);
  const message = cleanMultiLine(body.message, 5000);

  if (name.length < 1) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 3) {
    return NextResponse.json({ error: "Please add details about your project." }, { status: 400 });
  }

  const toEmail = cleanSingleLine(process.env.CONTACT_TO, 254) || DEFAULT_TO;
  const subject = `New Enquiry (${service}) from ${name}`;

  const textBody = [
    "New project enquiry from devntomsolutions.com",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone / WhatsApp: ${phone}` : null,
    `Service: ${service}`,
    "",
    "Project details:",
    message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0B1F3B;max-width:600px;line-height:1.6;">
      <h2 style="margin:0 0 16px;color:#0047AB;">New Project Enquiry</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:6px 0;font-weight:bold;width:130px;">Name</td><td style="padding:6px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Email</td><td style="padding:6px 0;">${escapeHtml(email)}</td></tr>
        ${phone ? `<tr><td style="padding:6px 0;font-weight:bold;">Phone / WhatsApp</td><td style="padding:6px 0;">${escapeHtml(phone)}</td></tr>` : ""}
        <tr><td style="padding:6px 0;font-weight:bold;">Service</td><td style="padding:6px 0;">${escapeHtml(service)}</td></tr>
      </table>
      <div style="background:#F4F8FE;border:1px solid #CBD8EE;border-radius:6px;padding:14px;">
        <p style="margin:0 0 8px;font-weight:bold;">Project details</p>
        <p style="margin:0;white-space:pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  // 1. Resend HTTP API (works on both Vercel and HTTPS-only containers)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      cleanSingleLine(process.env.CONTACT_FROM, 254) ||
      "Devntom Solutions <onboarding@resend.dev>";
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });
      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver your message right now. Please email info@devntomsolutions.com." },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { error: "Unable to deliver your message right now. Please email info@devntomsolutions.com." },
        { status: 502 },
      );
    }
  }

  // 2. Nodemailer SMTP (standard SMTP credentials in env)
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || "587");
    const secure = process.env.SMTP_SECURE === "true" || port === 465;
    const fromEmail = cleanSingleLine(process.env.CONTACT_FROM, 254) || smtpUser;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.isFinite(port) && port > 0 ? port : 587,
        secure,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { error: "Unable to deliver your message right now. Please email info@devntomsolutions.com." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json(
    {
      error:
        "Mail server is not configured yet. Please reach us directly at info@devntomsolutions.com or +92 325 6036838.",
    },
    { status: 503 },
  );
}
