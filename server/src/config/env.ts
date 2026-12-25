import { config } from "dotenv";

config();

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  HOST: process.env.HOST ?? "0.0.0.0",
  PORT: Number(process.env.PORT ?? 3000),
  DATABASE_URL: process.env.DATABASE_URL ?? "",
  JWT_SECRET: process.env.JWT_SECRET ?? "",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "",
  SMTP_HOST: process.env.SMTP_HOST ?? "smtp.mail.ru",
  SMTP_PORT: Number(process.env.SMTP_PORT ?? 465),
  SMTP_SECURE: process.env.SMTP_SECURE !== "false",
  SMTP_USER: process.env.SMTP_USER ?? "",
  SMTP_PASSWORD: process.env.SMTP_PASSWORD ?? "",
  MAIL_FROM: process.env.MAIL_FROM ?? process.env.SMTP_USER ?? "",
  MAIL_TO: process.env.MAIL_TO ?? "roman.koles@bk.ru",
  TRUST_PROXY: process.env.TRUST_PROXY === "true",
};

export const validateEnv = () => {
  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required");
  }
  if (!env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
  }
  if (!env.ADMIN_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(env.ADMIN_EMAIL)) {
    throw new Error("ADMIN_EMAIL must be a valid email address");
  }
};
