import axios from "axios";
import type { ApiErrorResponse, NormalizedApiError } from "@/types";

export class ApiError extends Error implements NormalizedApiError {
  public readonly statusCode: number;
  public readonly code?: string;
  public readonly errors?: Record<string, string[]>;

  constructor({ message, statusCode, code, errors }: NormalizedApiError) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
  }
}

export function toError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError<Partial<ApiErrorResponse>>(error)) {
    const statusCode =
      error.response?.data?.statusCode ?? error.response?.status ?? 500;
    const message =
      error.response?.data?.message ??
      error.message ??
      "An unexpected network error occurred.";
    const code = error.response?.data?.code ?? error.code;
    const errors = error.response?.data?.errors;

    return new ApiError({
      message,
      statusCode,
      code,
      errors,
    });
  }

  if (error instanceof Error) {
    return new ApiError({
      message: error.message || "An unexpected error occurred.",
      statusCode: 500,
    });
  }

  return new ApiError({
    message:
      typeof error === "string" && error.trim().length > 0
        ? error
        : "An unexpected error occurred.",
    statusCode: 500,
  });
}
