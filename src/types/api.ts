export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "RATE_LIMIT_EXCEEDED"
  | "RECIPIENT_NOT_FOUND"
  | "SERVICE_UNAVAILABLE"
  | "UNKNOWN_ERROR";

export interface RequestOptions {
  readonly signal?: AbortSignal;
  readonly timeout?: number;
}

export interface HttpClientConfig {
  readonly baseUrl: string;
  readonly timeout?: number;
  readonly retries?: number;
  readonly headers?: Record<string, string>;
}
