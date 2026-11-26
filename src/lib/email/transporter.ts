import nodemailer from "nodemailer";

export type MailEnv = {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  fromName: string;
  receiver: string;
};

export function readMailEnv(): MailEnv | null {
  const {
    BREVO_SMTP_HOST,
    BREVO_SMTP_PORT,
    BREVO_SMTP_USER,
    BREVO_SMTP_PASS,
    EMAIL_FROM,
    EMAIL_FROM_NAME,
    CONTACT_RECEIVER_EMAIL,
  } = process.env;

  if (!BREVO_SMTP_USER || !BREVO_SMTP_PASS || !EMAIL_FROM || !CONTACT_RECEIVER_EMAIL) return null;

  return {
    host: BREVO_SMTP_HOST || "smtp-relay.brevo.com",
    port: Number(BREVO_SMTP_PORT || 587),
    user: BREVO_SMTP_USER,
    pass: BREVO_SMTP_PASS,
    from: EMAIL_FROM,
    fromName: EMAIL_FROM_NAME || "StrongHold Digital Solutions",
    receiver: CONTACT_RECEIVER_EMAIL,
  };
}

export function createTransporter(env: MailEnv) {
  return nodemailer.createTransport({
    host: env.host,
    port: env.port,
    secure: false,
    auth: { user: env.user, pass: env.pass },
  });
}
