import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

/**
 * Shared nodemailer transporter.
 * Requires EMAIL_USER + EMAIL_PASS (+ optional EMAIL_TO) in .env.local.
 * See .env.example at the project root.
 */
let transporter: Transporter | null = null;

export function getMailer(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

export function isMailConfigured(): boolean {
  return Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);
}

export function mailRecipient(): string {
  return process.env.EMAIL_TO ?? process.env.EMAIL_USER ?? "";
}
