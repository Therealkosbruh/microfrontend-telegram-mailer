import { useMutation } from "@tanstack/react-query";
import { sendToTelegram } from "@/services/telegramService";
import type { MailerFromValues } from "@/schemas/mailerSchema";
import type { TelegramResponse } from "@/types/mail";

export function useMailerMutation(siteName: string) {
  return useMutation<TelegramResponse, Error, MailerFromValues>({
    mutationFn: (values) => sendToTelegram(values, siteName),
  });
}
