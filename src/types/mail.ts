import type { MailerFromValues } from "@/schemas/mailerSchema";

export interface TelegramPayload {
  chat_id: string;
  text: string;
  parse_mode: "HTML";
}

export interface TelegramSuccessResponse {
  ok: true;
  result: { message_id: number };
}

export interface TelegramErrorResponse {
  ok: false;
  error_code: number;
  description: string;
}

export type TelegramResponse = TelegramSuccessResponse | TelegramErrorResponse;

export const isTelegramSuccess = (
  r: TelegramResponse,
): r is TelegramSuccessResponse => r.ok;

export function formatTelegramMessage(
  values: MailerFromValues,
  siteName?: string,
): string {
  const phone = values.phone ? values.phone : "не указан";

  return [
    siteName ? `🌐 <b>Ресурс:</b> ${siteName}` : null,
    "📩 <b>Новое сообщение</b>",
    "",
    `👤 <b>Имя:</b> ${values.name}`,
    `📞 <b>Телефон:</b> ${phone}`,
    `✉️ <b>Email:</b> ${values.email}`,
    `📋 <b>Тема:</b> ${values.subject}`,
    "",
    `💬 <b>Сообщение:</b>`,
    values.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
