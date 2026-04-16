import { z } from "zod";
import { NAME_REGEX, PHONE_REGEX, MESSAGE_REGEX } from "@/lib/regex";

export const nameSchema = z
  .string()
  .min(2, "Должно содержать минимум 2 символа")
  .max(40, "Должно не привышать более 40 символов")
  .regex(NAME_REGEX, "Может содержать только буквы")
  .transform((s) => s.trim());

export const emailSchema = z
  .string()
  .min(1, "E-mail обязателен")
  .email("Введите корректный E-mail")
  .max(50, "E-mail не должен превышать 50 символов")
  .transform((s) => s.trim());

export const phoneSchema = z
  .string()
  .min(1, "Телефон обязателен")
  .regex(PHONE_REGEX, "Формат телефона: +7 (999) 999-99-99");

export const subjectSchema = z.string().min(1, "Выберите тему");

export const messageSchema = z
  .string()
  .min(5, "Сообщение может быть не менее 5 символов")
  .max(1000, "Сообщение не может превышать лимит в 1000 символов")
  .regex(
    MESSAGE_REGEX,
    "Сообщение может содержать только буквы, цифры и знаки препинания",
  );

export const mailerFormShema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  subject: subjectSchema,
  message: messageSchema,
});

export type MailerFromValues = z.infer<typeof mailerFormShema>;

export type MailerFromRawValues = z.input<typeof mailerFormShema>;
