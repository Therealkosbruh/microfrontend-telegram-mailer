import { Controller } from "react-hook-form";
import type { Control, FieldPath } from "react-hook-form";
import type { MailerFromValues } from "@/schemas/mailerSchema";
import { formatPhoneNumber } from "@/lib/phoneMask";
import { phoneKeyboardGuard } from "@/lib/keyboardGuard";
import styles from "./FormField.module.scss";

type Props = {
  label: string;
  name: FieldPath<MailerFromValues>;
  control: Control<MailerFromValues>;
  as?: "input" | "textarea";
  type?: string;
  sanitize?: (value: string) => string;
};

function getState(
  isTouched: boolean,
  value: string,
  hasError: boolean,
): "default" | "valid" | "invalid" | "empty" {
  if (!isTouched) return "default";
  if (!value) return "empty";
  if (hasError) return "invalid";
  return "valid";
}

function FormField({
  label,
  name,
  control,
  as: Tag = "input",
  type = "text",
  sanitize,
}: Props) {
  const isTel = type === "tel";

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const val = String(field.value ?? "");
        const state = getState(fieldState.isTouched, val, !!fieldState.error);

        const handleChange = (
          e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
        ) => {
          let next = e.target.value;
          if (isTel) next = formatPhoneNumber(next);
          else if (sanitize) next = sanitize(next);
          field.onChange(next);
        };

        const handlePaste = (
          e: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>,
        ) => {
          if (!isTel) return;
          e.preventDefault();
          field.onChange(formatPhoneNumber(e.clipboardData.getData("text")));
        };

        const sharedProps = {
          ...field,
          value: val,
          placeholder: " ",
          onChange: handleChange,
          onKeyDown: isTel ? phoneKeyboardGuard : undefined,
          onPaste: handlePaste,
        };

        return (
          <div className={styles.field} data-state={state}>
            <div className={styles.inputWrap}>
              {Tag === "textarea" ? (
                <textarea
                  {...sharedProps}
                  className={styles.textarea}
                  rows={4}
                />
              ) : (
                <input {...sharedProps} type={type} className={styles.input} />
              )}
              <label className={styles.label}>{label}</label>
            </div>

            {fieldState.error && (
              <span className={styles.errorMsg}>
                {fieldState.error.message}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}

export default FormField;
