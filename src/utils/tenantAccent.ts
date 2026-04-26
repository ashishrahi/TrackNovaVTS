/**
 * Deterministic brand accent for a workspace when the tenant has not set `loginBranding.primaryColor`.
 * Returns an `hsl()` string so MUI's `alpha()` and `bgcolor` work reliably.
 */
export function accentFromWorkspaceSlug(slug: string | undefined | null): string {
  const s = String(slug || "default").toLowerCase();
  let h = 0;
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  const hue = h % 360;
  return `hsl(${hue}, 58%, 42%)`;
}

export function isLikelyHexColor(s: string | undefined | null): boolean {
  if (!s) return false;
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(s.trim());
}
