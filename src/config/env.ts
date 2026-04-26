/**
 * Central Vite environment accessors (import.meta.env).
 * VITE_API_BASE: primary REST API base, e.g. http://localhost:5000/api
 */
import { BRAND } from "./brand";

function ensureTrailingSlash(url: string): string {
  return url.replace(/\/?$/, "/");
}

export function getApiBaseUrl(): string {
  const v = (import.meta.env.VITE_API_BASE as string | undefined)?.trim();
  if (v) return ensureTrailingSlash(v);
  return "http://localhost:5000/api/";
}

/** Global v1 path segment (appended to origin if relative, else full URL). */
export function getGlobalApiV1Url(): string {
  const v = (import.meta.env.VITE_GLOBAL_API_V1 as string | undefined)?.trim();
  if (v) return v.replace(/\/?$/, "");
  return "http://localhost:5000/api/v1";
}

export function getBotApiBaseUrl(): string {
  const v = (import.meta.env.VITE_BOT_API_BASE as string | undefined)?.trim();
  if (v) return ensureTrailingSlash(v);
  return "http://103.12.1.132:8171/";
}

export function getNodeApiBaseUrl(): string {
  const v = (import.meta.env.VITE_NODE_API_BASE as string | undefined)?.trim();
  if (v) return ensureTrailingSlash(v);
  return "http://103.12.1.132:8204/api/";
}

export function getTenantDefaultCompanyName(): string {
  return (
    (import.meta.env.VITE_TENANT_DEFAULT_NAME as string | undefined)?.trim() ||
    BRAND.name
  );
}

export function getTenantDefaultLogoUrl(): string | null {
  const v = (import.meta.env.VITE_TENANT_DEFAULT_LOGO as string | undefined)?.trim();
  return v || null;
}

/**
 * Production app hostname for tenant subdomains, e.g. `tracknova.com` for `acme.tracknova.com`.
 * If unset, subdomain auto-detection is disabled (dev-style workspace field is shown on any host).
 */
export function getAppRootDomain(): string {
  return (import.meta.env.VITE_ROOT_DOMAIN as string | undefined)?.trim().toLowerCase() || "";
}
