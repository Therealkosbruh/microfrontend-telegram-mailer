import { AppError } from "@/types/error/AppError";

export class ValidationError extends AppError {
  constructor(
    message = "Данные формы не прошли проверку.",
    readonly fields?: Partial<Record<string, string[]>>,
  ) {
    super(message, "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}
