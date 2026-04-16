import { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./ErrorPopup.module.scss";

type Props = {
  message: string;
  onClose: () => void;
};

function ErrorPopup({ message, onClose }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close"
        >
          <img src="/icons/x.svg" width={18} height={18} alt="" />
        </button>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.icon}
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M4 8v-2a2 2 0 0 1 2 -2h2" />
          <path d="M4 16v2a2 2 0 0 0 2 2h2" />
          <path d="M16 4h2a2 2 0 0 1 2 2v2" />
          <path d="M16 20h2a2 2 0 0 0 2 -2v-2" />
          <path d="M9 10h.01" />
          <path d="M15 10h.01" />
          <path d="M9.5 15.05a3.5 3.5 0 0 1 5 0" />
        </svg>

        <h3 className={styles.title}>Error</h3>
        <p className={styles.message}>{message}</p>
      </div>
    </div>,
    document.body,
  );
}

export default ErrorPopup;
