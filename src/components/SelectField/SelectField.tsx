import { useState, useRef, useEffect } from "react";
import { Controller } from "react-hook-form";
import type {
  Control,
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
} from "react-hook-form";
import type { MailerFromValues } from "@/schemas/mailerSchema";
import styles from "./SelectField.module.scss";

type SelectOption = {
  value: string;
  label: string;
};

type Props = {
  label: string;
  name: FieldPath<MailerFromValues>;
  control: Control<MailerFromValues>;
  options: SelectOption[];
};

type ControlProps = {
  field: ControllerRenderProps<MailerFromValues, FieldPath<MailerFromValues>>;
  fieldState: ControllerFieldState;
  label: string;
  options: SelectOption[];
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

function SelectControl({ field, fieldState, label, options }: ControlProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const val = String(field.value ?? "");
  const state = getState(fieldState.isTouched, val, !!fieldState.error);
  const selectedLabel = options.find((o) => o.value === val)?.label ?? "";

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const toggle = () => {
    if (!isOpen) field.onBlur();
    setIsOpen((o) => !o);
  };

  return (
    <div className={styles.field} data-state={state}>
      <div className={styles.selectWrap} ref={wrapRef}>
        <div
          className={`${styles.control} ${isOpen ? styles.controlOpen : ""}`}
          onClick={toggle}
        >
          <span
            className={`${styles.label} ${val || isOpen ? styles.labelFloated : ""}`}
          >
            {label}
          </span>

          {val && <span className={styles.value}>{selectedLabel}</span>}

          <span
            className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
            aria-hidden
          />
        </div>

        {isOpen && (
          <ul className={styles.dropdown}>
            {options.map((opt) => (
              <li
                key={opt.value}
                className={`${styles.option} ${opt.value === val ? styles.optionSelected : ""}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  field.onChange(opt.value);
                  setIsOpen(false);
                }}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {fieldState.error && (
        <span className={styles.errorMsg}>{fieldState.error.message}</span>
      )}
    </div>
  );
}

function SelectField({ label, name, control, options }: Props) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <SelectControl
          field={field}
          fieldState={fieldState}
          label={label}
          options={options}
        />
      )}
    />
  );
}

export default SelectField;
