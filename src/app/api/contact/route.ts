import { NextResponse } from "next/server";
import { createTransporter, readMailEnv } from "@/lib/email/transporter";
import { buildConfirmationEmail, buildNotificationEmail, parseEnquiry } from "@/lib/email/contact.emails";
import { isRateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseEnquiry(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const env = readMailEnv();
  if (!env) {
    console.error("Contact form: email environment variables are missing.");
    return NextResponse.json({ error: "The form is not set up yet. Please contact us directly." }, { status: 500 });
  }

  const { enquiry } = parsed;
  const transporter = createTransporter(env);

  try {
    const notification = await buildNotificationEmail(enquiry);
    await transporter.sendMail({
      from: `"StrongHold Website" <${env.from}>`,
      to: env.receiver,
      replyTo: `"${enquiry.name.replace(/"/g, "")}" <${enquiry.email}>`,
      subject: notification.subject,
      text: notification.text,
      html: notification.html,
    });
  } catch (error) {
    console.error("Contact form send failed:", error);
    return NextResponse.json({ error: "Your message could not be sent. Please try again later." }, { status: 500 });
  }

  try {
    const confirmation = await buildConfirmationEmail(enquiry);
    await transporter.sendMail({
      from: `"${env.fromName.replace(/"/g, "")}" <${env.from}>`,
      to: enquiry.email,
      replyTo: env.receiver,
      subject: confirmation.subject,
      text: confirmation.text,
      html: confirmation.html,
    });
  } catch (error) {
    console.error("Contact form confirmation failed:", error);
  }

  return NextResponse.json({ ok: true });
}
