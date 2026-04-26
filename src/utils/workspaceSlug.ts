/**
 * Matches API `workspaceSlugify` / `normalizeWorkspaceSlug`: user-entered company name or slug
 * becomes the same string stored as `Company.workspaceSlug` (e.g. "Testing Company" → "testing-company",
 * "testingCompany" → "testingcompany"). Empty/whitespace-only input returns "" (never the literal "company").
 */
export function workspaceSlugifyInput(raw: string): string {
  const t = String(raw ?? "").trim();
  if (!t) return "";
  const s = t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return (s || "company").slice(0, 64);
}
