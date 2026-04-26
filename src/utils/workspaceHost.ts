import { getAppRootDomain } from "../config/env";

/** Subdomains that are never treated as a tenant workspace. */
const RESERVED = new Set([
  "www",
  "app",
  "api",
  "mail",
  "cdn",
  "static",
  "docs",
  "status",
  "admin",
  "login",
]);

export type WorkspaceHostMode = "tenant" | "manual";

export type WorkspaceHostInfo = {
  mode: WorkspaceHostMode;
  /** When mode is `tenant`, the workspace slug from the hostname (e.g. acme from acme.tracknova.com). */
  hostWorkspaceSlug: string | null;
  /** True when the user must enter a workspace (localhost, dev, apex, or unconfigured root domain). */
  showWorkspaceField: boolean;
  hostname: string;
};

function isLocalDevHost(host: string): boolean {
  const h = host.toLowerCase();
  return (
    h === "localhost" ||
    h === "127.0.0.1" ||
    h === "0.0.0.0" ||
    h.endsWith(".local") ||
    h.startsWith("127.") ||
    h.startsWith("192.168.") ||
    h.startsWith("10.")
  );
}

/**
 * Resolves how the login page should treat the current host for workspace selection.
 * - Tenant subdomain: only username/password; workspace is derived from the host.
 * - Manual: show workspace field (and remember last in localStorage).
 */
export function getWorkspaceHostInfo(overrides?: { hostname?: string; rootDomain?: string }): WorkspaceHostInfo {
  if (typeof window === "undefined") {
    return {
      mode: "manual",
      hostWorkspaceSlug: null,
      showWorkspaceField: true,
      hostname: "",
    };
  }
  const hostname = (overrides?.hostname ?? window.location.hostname).toLowerCase();
  const rootDomain = (overrides?.rootDomain ?? getAppRootDomain()).toLowerCase();

  if (isLocalDevHost(hostname) || !rootDomain) {
    return { mode: "manual", hostWorkspaceSlug: null, showWorkspaceField: true, hostname };
  }

  if (hostname === rootDomain || hostname === `www.${rootDomain}`) {
    return { mode: "manual", hostWorkspaceSlug: null, showWorkspaceField: true, hostname };
  }

  if (!hostname.endsWith(`.${rootDomain}`)) {
    // e.g. preview: *.vercel.app — treat like dev: ask for workspace
    return { mode: "manual", hostWorkspaceSlug: null, showWorkspaceField: true, hostname };
  }

  const sub = hostname.slice(0, hostname.length - rootDomain.length - 1);
  if (sub.includes(".")) {
    // only single-level tenant host supported for auto-resolve
    return { mode: "manual", hostWorkspaceSlug: null, showWorkspaceField: true, hostname };
  }
  if (!sub || RESERVED.has(sub)) {
    return { mode: "manual", hostWorkspaceSlug: null, showWorkspaceField: true, hostname };
  }

  return {
    mode: "tenant",
    hostWorkspaceSlug: sub,
    showWorkspaceField: false,
    hostname,
  };
}
