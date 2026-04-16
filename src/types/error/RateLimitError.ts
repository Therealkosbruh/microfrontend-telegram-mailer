import { AppError } from "@/types/error/AppError";

export class RateLimitError extends AppError {
  constructor(
    message = "Слишком много запросов. Попробуйте чуть позже.",
    readonly retryAfter?: number,
  ) {
    super(message, "RATE_LIMIT_EXCEEDED");
    this.name = "RateLimitError";
  }
}
