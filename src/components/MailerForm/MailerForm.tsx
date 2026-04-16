import { useState, useEffect } from "react";
import { useMailerForm } from "@/hooks/useMailerForm";
import { useMailerMutation } from "@/hooks/useMailerMutation";
import FormField from "@/components/FormField/FormField";
import SelectField from "@/components/SelectField/SelectField";
import ErrorPopup from "@/components/ErrorPopup/ErrorPopup";
import IconArrow from "@/components/icons/IconArrow";
import IconCheck from "@/components/icons/IconCheck";
import { SUBJECT_OPTIONS } from "@/constants/formOptions";
import styles from "./MailerForm.module.scss";

type Props = {
  mainColor: string;
  siteName: string;
  isDark?: boolean;
  bgColor?: string;
};

const lettersOnly = (v: string) => v.replace(/\d/g, "");

function MailerForm({ mainColor, siteName, isDark = false, bgColor }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useMailerForm();
  const { mutate, isPending, isSuccess, isError, error } =
    useMailerMutation(siteName);

  const [isSending, setIsSending] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isError) {
      setErrorMessage(
        error?.message ?? "Something went wrong. Please try again.",
      );
      setShowError(true);
      reset();
    }
  }, [isError, error, reset]);

  const onSubmit = handleSubmit((values) => {
    setIsSending(true);
    mutate(values, {
      onSettled: () => setTimeout(() => setIsSending(false), 2000),
    });
  });

  const handleCloseError = () => {
    setShowError(false);
    setErrorMessage("");
  };

  const showSuccess = isSuccess && !isSending;

  return (
    <section
      className={styles.wrapper}
      style={
        {
          "--main-color": mainColor,
          "--text-color": isDark ? "#ffffff" : "#111827",
          "--surface-color": bgColor ?? (isDark ? "#0f0f0f" : "#ffffff"),
        } as React.CSSProperties
      }
    >
      <h2 className={styles.title}>Feedback</h2>

      <form onSubmit={onSubmit} className={styles.form} noValidate>
        <div className={styles.row}>
          <FormField
            label="Имя"
            name="name"
            control={control}
            sanitize={lettersOnly}
          />
          <FormField
            label="Email"
            name="email"
            control={control}
            type="email"
          />
        </div>

        <div className={styles.row}>
          <FormField
            label="Телефон"
            name="phone"
            control={control}
            type="tel"
          />
          <SelectField
            label="Тема"
            name="subject"
            control={control}
            options={SUBJECT_OPTIONS}
          />
        </div>

        <FormField
          label="Сообщение"
          name="message"
          control={control}
          as="textarea"
        />

        <div className={styles.footer}>
          <button
            type={showSuccess ? "button" : "submit"}
            className={`${styles.btn} ${showSuccess ? styles.btnSuccess : ""}`}
            disabled={!isValid || isPending || isSending || showSuccess}
          >
            <span>{showSuccess ? "Sended" : "Send"}</span>

            <span className={styles.iconArea}>
              <span
                className={`${styles.iconStatic} ${isSending || showSuccess ? styles.iconHidden : ""}`}
              >
                <IconArrow />
              </span>

              <span
                className={`${styles.btnFlyWrap} ${isSending ? styles.iconVisible : styles.iconHidden}`}
              >
                <span className={styles.windLines}>
                  <span />
                  <span />
                  <span />
                </span>
                <span className={styles.iconFlying}>
                  <IconArrow />
                </span>
              </span>

              <span
                className={`${styles.iconStatic} ${showSuccess ? styles.iconVisible : styles.iconHidden}`}
              >
                <IconCheck />
              </span>
            </span>
          </button>
        </div>
      </form>

      {showError && (
        <ErrorPopup message={errorMessage} onClose={handleCloseError} />
      )}
    </section>
  );
}

export default MailerForm;
