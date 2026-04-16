export type SubmitStatus = "idle" | "loading" | "success" | "error";

export type OnSuccessCallback = (messageId: string) => void;
export type OnErrorCallback = (message: string) => void;

export interface BaseFormProps {
  readonly onSuccess?: OnSuccessCallback;
  readonly onError?: OnErrorCallback;
  readonly className?: string;
}
