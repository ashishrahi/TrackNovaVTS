const KEY = "tracknova_last_workspace_slug";

export function getLastWorkspaceSlug(): string {
  try {
    return String(localStorage.getItem(KEY) || "").trim().toLowerCase();
  } catch {
    return "";
  }
}

export function setLastWorkspaceSlug(slug: string): void {
  const s = String(slug || "")
    .trim()
    .toLowerCase();
  if (!s) return;
  try {
    localStorage.setItem(KEY, s);
  } catch {
    // ignore
  }
}
