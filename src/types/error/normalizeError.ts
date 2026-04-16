import { AppError } from "@/types/error/AppError";
import { isAppError } from "@/types/error/errorGuards";

export const normalizeError = (e: unknown): AppError => {
  if (isAppError(e)) return e;
  if (e instanceof Error) return new AppError(e.message, "UNKNOWN_ERROR");
  return new AppError("Произошла неизвестная ошибка.", "UNKNOWN_ERROR");
};
