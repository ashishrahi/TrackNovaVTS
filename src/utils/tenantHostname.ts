import { getTenantBaseHost } from "../config/env";

/**
 * Mirrors backend subdomain label normalization ({@link workspaceSlugify} semantics)
 * for a single DNS label (workspace subdomain).
 */
function workspaceSlugFromSubdomainLabel(label: string): string {
  const s = String(label || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return (s || "").slice(0, 64) || "";
}

/**
 * Parses `{slug}.{tenantBase}` (and rejects nested subdomains).
 * `tenantBase` should match backend `TENANT_BASE_HOST` (e.g. `saas.example.com`).
 */
export function getWorkspaceSlugFromHostname(
  hostname: string,
  tenantBaseHost: string
): string | null {
  const host = hostname.trim().toLowerCase();
  const base = tenantBaseHost.trim().toLowerCase();
  if (!host || !base) return null;
  const suffix = `.${base}`;
  if (host === base || host === `www.${base}` || !host.endsWith(suffix)) {
    return null;
  }
  const left = host.slice(0, -suffix.length);
  if (!left || left.includes(".")) return null;
  const slug = workspaceSlugFromSubdomainLabel(left);
  return slug || null;
}

/**
 * Value for `x-tenant-id`: optional explicit override on localhost/dev, else workspace slug from host.
 * Backend accepts MongoDB ObjectId or normalized workspace slug.
 */
export function resolveClientTenantHint(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const override = import.meta.env.VITE_X_TENANT_ID?.trim();
  if (override) return override;
  const base = getTenantBaseHost();
  if (!base) return undefined;
  return getWorkspaceSlugFromHostname(window.location.hostname, base) ?? undefined;
}
