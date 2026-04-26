import type { ApiSuccessBody, SaaSTokenBundle } from "./types";

type RefreshInner = {
  token?: string;
  accessToken?: string;
  navigateTo?: string;
  role?: string;
  username?: string;
  data?: unknown;
  isSuccess?: boolean;
  message?: string;
};

/**
 * v2/refresh can return `ApiSuccessResponse.common()` — payload lives in `data` with legacy `token` field
 * or `ApiSuccessResponse` standard with `data.accessToken` (e.g. signin).
 */
export function extractTokenBundle(
  body: ApiSuccessBody<RefreshInner> | null | undefined
): SaaSTokenBundle | null {
  if (!body?.data) return null;
  const p = body.data;
  const accessToken = p.token ?? p.accessToken;
  if (typeof accessToken !== "string" || !accessToken) return null;
  return {
    accessToken,
    navigateTo: p.navigateTo,
    role: p.role,
    username: p.username,
  };
}
