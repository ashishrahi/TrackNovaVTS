import { AxiosError } from "axios";
import type { ApiErrorBody, ApiValidationIssue } from "./types";

type ErrData = ApiErrorBody & Record<string, unknown>;

/**
 * Resolves a user-facing string from a failed API call (new envelope or legacy .NET names).
 * Optionally appends `requestId` from `meta` (support / ops).
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = "Request failed. Please try again."
): string {
  if (!error) return fallback;

  const ax = error as AxiosError<ErrData>;
  const d = ax.response?.data;

  if (d && typeof d === "object") {
    if (Array.isArray((d as ErrData).errors) && (d as ErrData).errors!.length) {
      return formatValidationErrors((d as ErrData).errors!);
    }
    const msg = (d as ErrData).message;
    if (typeof msg === "string" && msg.trim()) {
      return appendRequestIdIfPresent(msg, (d as ErrData).meta);
    }
    const legacy = (d as Record<string, unknown>).ErrorMessage;
    if (typeof legacy === "string" && legacy.trim()) {
      return String(legacy);
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

/**
 * User-facing string from a success/failure response body (message, ErrorMessage, etc.).
 */
export function getMessageFromApiData(
  data: unknown,
  fallback = "Request failed. Please try again."
): string {
  if (data == null) return fallback;
  if (typeof data === "string" && data.trim()) return data;
  if (typeof data === "object") {
    const d = data as Record<string, unknown>;
    const message = d.message;
    if (typeof message === "string" && message.trim()) return message;
    const legacy = d.ErrorMessage;
    if (typeof legacy === "string" && legacy.trim()) return legacy;
  }
  return fallback;
}

function formatValidationErrors(errors: ApiValidationIssue[]): string {
  return errors
    .map((e) => {
      const field = e.path ?? e.field;
      const m = e.message ?? e.msg;
      if (field && m) return `${field}: ${m}`;
      if (m) return String(m);
      return JSON.stringify(e);
    })
    .join(" · ");
}

function appendRequestIdIfPresent(
  message: string,
  meta: { requestId?: string } | undefined
): string {
  const id = meta?.requestId;
  if (id && !message.includes(id)) {
    return `${message} (ref: ${id})`;
  }
  return message;
}
