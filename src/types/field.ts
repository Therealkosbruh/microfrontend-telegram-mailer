import type { MailerFromRawValues } from "@/schemas/mailerSchema";

export type FieldName = keyof MailerFromRawValues;

export interface FieldMeta {
  readonly label: string;
  readonly placeholder: string;
  readonly autoComplete?: string;
  readonly inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}

export type FieldMetaMap = Record<FieldName, FieldMeta>;
