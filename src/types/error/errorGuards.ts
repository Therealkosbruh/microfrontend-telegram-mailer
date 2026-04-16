import { AppError } from "@/types/error/AppError";
import { NetworkError } from "@/types/error/NetworkError";
import { ValidationError } from "@/types/error/ValidationError";
import { RateLimitError } from "@/types/error/RateLimitError";
import { ServiceUnavailableError } from "@/types/error/ServiceUnavailableError";

export const isAppError = (e: unknown): e is AppError => e instanceof AppError;

export const isNetworkError = (e: unknown): e is NetworkError =>
  e instanceof NetworkError;

export const isValidationError = (e: unknown): e is ValidationError =>
  e instanceof ValidationError;

export const isRateLimitError = (e: unknown): e is RateLimitError =>
  e instanceof RateLimitError;

export const isServiceUnavailableError = (
  e: unknown,
): e is ServiceUnavailableError => e instanceof ServiceUnavailableError;
