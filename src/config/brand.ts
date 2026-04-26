export const BRAND = {
  name: "TrackNova",
  tagline: "Enterprise-grade live fleet intelligence, alerts, and reporting in one multi-tenant platform.",
  supportEmail: "support@tracknova.com",
} as const;

/** Suffix for browser tab title (after company or product name). */
export const APP_TITLE_TAGLINE = "Fleet Intelligence Platform";

export const APP_TITLE = `${BRAND.name} | ${APP_TITLE_TAGLINE}`;

export function getBrandedAppTitle(companyName: string) {
  return `${companyName} | ${APP_TITLE_TAGLINE}`;
}
