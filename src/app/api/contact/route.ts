import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { contactSchema } from "@/lib/contact-schema";

const requiredEnvVars = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "CONTACT_EMAIL_TO",
] as const;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];

      return NextResponse.json(
        {
          message:
            firstIssue?.message ?? "Проверьте корректность заполнения формы.",
        },
        { status: 400 },
      );
    }

    const missingEnvVar = requiredEnvVars.find(
      (key) => !process.env[key] || process.env[key]?.trim() === "",
    );

    if (missingEnvVar) {
      return NextResponse.json(
        {
          message:
            "Почтовый сервер ещё не настроен. Заполните SMTP-переменные окружения и повторите отправку.",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const { name, email, companyName, businessType, message } = parsed.data;

    await transporter.sendMail({
      from: process.env.CONTACT_EMAIL_FROM ?? process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL_TO,
      replyTo: email,
      subject: `Новая заявка с сайта NEXA Automation: ${companyName}`,
      text: [
        `Имя: ${name}`,
        `Email: ${email}`,
        `Компания: ${companyName}`,
        `Тип бизнеса: ${businessType}`,
        "",
        "Сообщение:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.7;">
          <h2 style="margin-bottom: 16px;">Новая заявка с сайта NEXA Automation</h2>
          <p><strong>Имя:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Компания:</strong> ${escapeHtml(companyName)}</p>
          <p><strong>Тип бизнеса:</strong> ${escapeHtml(businessType)}</p>
          <p><strong>Сообщение:</strong></p>
          <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
        </div>
      `,
    });

    return NextResponse.json({
      message: "Заявка успешно отправлена.",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        message:
          "Не удалось отправить заявку. Проверьте настройки почты и попробуйте ещё раз.",
      },
      { status: 500 },
    );
  }
}
