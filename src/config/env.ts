/**
 * Central Vite environment accessors (import.meta.env).
 * VITE_API_BASE: primary REST API base
 */

import { BRAND } from "./brand";

function ensureTrailingSlash(url: string): string {
  return url.replace(/\/?$/, "/");
}

export function getApiBaseUrl(): string {
  const v = import.meta.env.VITE_API_BASE?.trim();
  if (v) return ensureTrailingSlash(v);

  return import.meta.env.PROD
    ? "https://api-v1.ashishrahidev.site/api/"
    : "http://localhost:5000/api/";
}

export function getGlobalApiV1Url(): string {
  const v = import.meta.env.VITE_GLOBAL_API_V1?.trim();
  if (v) return v.replace(/\/?$/, "");

  return import.meta.env.PROD
    ? "https://api-v1.ashishrahidev.site/api/v1"
    : "http://localhost:5000/api/v1";
}

export function getBotApiBaseUrl(): string {
  const v = import.meta.env.VITE_BOT_API_BASE?.trim();
  if (v) return ensureTrailingSlash(v);

  return import.meta.env.DEV ? "http://localhost:8171/" : "";
}

export function getNodeApiBaseUrl(): string {
  const v = import.meta.env.VITE_NODE_API_BASE?.trim();
  if (v) return ensureTrailingSlash(v);

  return import.meta.env.DEV ? "http://localhost:8204/api/" : "";
}

export function getGoogleCaptchaSiteKey(): string {
  return import.meta.env.VITE_GOOGLE_CAPTCHA_SITE_KEY?.trim() || "";
}

export function getTenantDefaultCompanyName(): string {
  return import.meta.env.VITE_TENANT_DEFAULT_NAME?.trim() || BRAND.name;
}

export function getTenantDefaultLogoUrl(): string | null {
  return import.meta.env.VITE_TENANT_DEFAULT_LOGO?.trim() || null;
}

export function getAppRootDomain(): string {
  return import.meta.env.VITE_ROOT_DOMAIN?.trim().toLowerCase() || "";
}

/** Same apex as backend `TENANT_BASE_HOST` for `{slug}.{base}` parsing. */
export function getTenantBaseHost(): string {
  const explicit = import.meta.env.VITE_TENANT_BASE_HOST?.trim().toLowerCase();
  if (explicit) return explicit;
  return getAppRootDomain();
}