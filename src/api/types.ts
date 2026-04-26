/**
 * Aligned with backend `ApiSuccessResponse` / `ApiErrorResponse` JSON shape.
 * @see my_VTS_API/utils/apiResponse/
 */

export interface ApiResponseMeta {
  timestamp?: string;
  requestId?: string;
  traceId?: string;
  pagination?: Record<string, unknown>;
  [k: string]: unknown;
}

export interface ApiSuccessBody<T = unknown> {
  isSuccess: boolean;
  message?: string;
  statusCode?: number;
  status?: string | number | boolean;
  data?: T;
  /** Legacy common() envelope */
  rowCount?: number;
  pageNo?: number;
  pageSize?: number;
  totalCount?: number;
  meta?: ApiResponseMeta;
}

export interface ApiValidationIssue {
  path?: string;
  field?: string;
  message?: string;
  msg?: string;
  code?: string;
  [k: string]: unknown;
}

export interface ApiErrorBody {
  isSuccess: false;
  statusCode?: number;
  message: string;
  errorCode?: string;
  errorDetails?: unknown;
  errors?: ApiValidationIssue[];
  meta?: ApiResponseMeta;
  stack?: string;
}

export type SaaSTokenBundle = {
  accessToken: string;
  navigateTo?: string;
  role?: string;
  username?: string;
};
