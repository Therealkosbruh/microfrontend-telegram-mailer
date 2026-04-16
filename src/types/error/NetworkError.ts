import { AppError } from "@/types/error/AppError";

export class NetworkError extends AppError {
  constructor(message = "Ошибка сети. Проверьте подключение к интернету.") {
    super(message, "SERVICE_UNAVAILABLE");
    this.name = "NetworkError";
  }

  static fromUnknown(cause: unknown): NetworkError {
    const message = cause instanceof Error ? cause.message : String(cause);
    return new NetworkError(message);
  }
}
