import { AppError } from "@/types/error/AppError";

export class ServiceUnavailableError extends AppError {
  constructor(message = "Сервис временно недоступен. Попробуйте позже.") {
    super(message, "SERVICE_UNAVAILABLE");
    this.name = "ServiceUnavailableError";
  }
}
