import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateContactPayload } from "@/lib/validation";
import { SITE_CONFIG } from "@/config/site";

export const runtime = "nodejs";

const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.timestamp > WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }

  if (record.count >= MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validation = validateContactPayload(body);

    if (!validation.valid || !validation.sanitized) {
      return NextResponse.json(
        { error: "Validation failed.", fieldErrors: validation.errors },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = validation.sanitized;

    if (website) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure = process.env.SMTP_SECURE !== "false";
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || SITE_CONFIG.email;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error("Missing SMTP configuration in environment variables.");
      return NextResponse.json(
        {
          error:
            "Email service is currently unconfigured. Please reach out directly via email.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.verify();

    await transporter.sendMail({
      from: `"CyberKamui Portfolio" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio Inquiry] ${subject}`,
      text: [
        `New message from your portfolio contact form:`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #09090b; color: #fafafa; border: 1px solid #27272a; border-radius: 8px;">
          <h2 style="margin: 0 0 16px; font-size: 18px; color: #10b981;">New Portfolio Inquiry</h2>
          <p style="margin: 4px 0; color: #a1a1aa;"><strong style="color: #fafafa;">From:</strong> ${name} (${email})</p>
          <p style="margin: 4px 0 20px; color: #a1a1aa;"><strong style="color: #fafafa;">Subject:</strong> ${subject}</p>
          <div style="padding: 16px; background-color: #111113; border: 1px solid #27272a; border-radius: 6px; white-space: pre-wrap; line-height: 1.6; color: #e4e4e7;">${message}</div>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Your message has been sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("SMTP Contact Error:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try emailing directly." },
      { status: 500 }
    );
  }
}
