import ky from "ky";
import type { MailerFromValues } from "@/schemas/mailerSchema";
import type { TelegramPayload, TelegramResponse } from "@/types/mail";
import { formatTelegramMessage } from "@/types/mail";

const TELEGRAM_API = "https://api.telegram.org";
const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string;

export async function sendToTelegram(
  values: MailerFromValues,
  siteName?: string,
): Promise<TelegramResponse> {
  const payload: TelegramPayload = {
    chat_id: CHAT_ID,
    text: formatTelegramMessage(values, siteName),
    parse_mode: "HTML",
  };

  return ky
    .post(`${TELEGRAM_API}/bot${BOT_TOKEN}/sendMessage`, { json: payload })
    .json<TelegramResponse>();
}
