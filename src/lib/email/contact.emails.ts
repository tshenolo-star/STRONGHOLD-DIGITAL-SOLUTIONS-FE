import { renderParagraphs, renderStrongHoldEmail, field } from "./base.template";
import { site } from "@/data/site";

export type Enquiry = {
  isQuote: boolean;
  name: string;
  email: string;
  rows: [string, string][];
  text: string;
};

export type ParsedEnquiry = { ok: true; enquiry: Enquiry } | { ok: false; error: string };

export type BuiltEmail = { subject: string; html: string; text: string };

const singleLine = (value: unknown, max: number) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

const multiLine = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export function parseEnquiry(body: Record<string, unknown>): ParsedEnquiry {
  const isQuote = body.type === "quote";
  const name = singleLine(body.name, 100).replace(/[<>]/g, "");
  const email = singleLine(body.email, 150);
  const phone = singleLine(body.phone, 30);
  const text = multiLine(isQuote ? body.details : body.message, 3000);

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || text.length < 10) {
    return { ok: false, error: "Please fill in your name, a valid email and a message." };
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "-"],
  ];

  if (isQuote) {
    const services = Array.isArray(body.services)
      ? body.services.map((item) => singleLine(item, 80)).filter(Boolean)
      : [];
    rows.push(
      ["Company", singleLine(body.company, 120) || "-"],
      ["Services", services.join(", ") || "Not sure yet"],
      ["Client type", singleLine(body.businessType, 80) || "-"],
      ["Team size", singleLine(body.teamSize, 80) || "-"],
      ["Timeline", singleLine(body.timeline, 80) || "-"],
    );
  } else {
    rows.push(["Interested in", singleLine(body.service, 80) || "Not sure yet"]);
  }

  return { ok: true, enquiry: { isQuote, name, email, rows, text } };
}

export async function buildNotificationEmail(enquiry: Enquiry): Promise<BuiltEmail> {
  const { isQuote, name, email, rows, text } = enquiry;
  const messageLabel = isQuote ? "Project details" : "Message";
  const heading = isQuote ? "New Quote Request" : "New Contact Form Submission";

  const html = await renderStrongHoldEmail({
    previewText: `${isQuote ? "New quote request" : "New website message"} from ${name}`,
    heading,
    bodyMjml: `${rows.map(([label, value]) => field(label, value)).join("")}${field(messageLabel, text)}`,
    ctaLabel: `Reply to ${name}`,
    ctaHref: `mailto:${email}`,
  });

  const plain = `${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${messageLabel}:\n${text}`;

  return {
    subject: isQuote ? `New quote request from ${name}` : `New enquiry from ${name}`,
    html,
    text: plain,
  };
}

export async function buildConfirmationEmail(enquiry: Enquiry): Promise<BuiltEmail> {
  const { isQuote, name, rows, text } = enquiry;
  const firstName = name.split(" ")[0];
  const messageLabel = isQuote ? "Project details" : "Your message";
  const intro = isQuote
    ? `We have received your quote request. ${site.responseTime}\n\nHere is a copy of what you sent:`
    : `We have received your message. ${site.responseTime}\n\nHere is a copy of what you sent:`;

  const html = await renderStrongHoldEmail({
    previewText: "Thanks for contacting StrongHold Digital Solutions",
    heading: `Thanks for reaching out, ${firstName}`,
    bodyMjml: `${renderParagraphs(intro)}${rows
      .filter(([label]) => label !== "Name" && label !== "Email")
      .map(([label, value]) => field(label, value))
      .join("")}${field(messageLabel, text)}`,
  });

  const plain = `${intro}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${messageLabel}:\n${text}`;

  return {
    subject: `We received your ${isQuote ? "quote request" : "message"} - ${site.name}`,
    html,
    text: plain,
  };
}
