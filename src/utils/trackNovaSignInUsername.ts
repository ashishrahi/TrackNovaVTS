/** Mirrors `my_VTS_API/utils/trackNovaSignInUsername.js` for pre-submit display fallbacks. */

function normalizePhoneDigits(phoneRaw: string): string {
  return String(phoneRaw ?? "").replace(/\D/g, "");
}

function normalizeToLocalTenDigits(phoneRaw: string): string {
  let d = normalizePhoneDigits(phoneRaw);
  if (d.length === 12 && d.startsWith("91")) {
    d = d.slice(-10);
  } else if (d.length > 10) {
    d = d.slice(-10);
  }
  return d;
}

function last4PhoneDigits(phoneRaw: string): string {
  const d = normalizeToLocalTenDigits(phoneRaw);
  if (d.length >= 4) {
    return d.slice(-4);
  }
  return d.padStart(4, "0");
}

function firstNameTokenFromAdminName(adminName: string): string {
  const first = String(adminName ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)[0] ?? "";
  const alnum = first.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return alnum.length > 0 ? alnum : "user";
}

/**
 * @param contactName - admin / contact full name
 * @param companyPhone - 10-digit local, or any format accepted by the API
 */
export function buildTrackNovaSignInUsername(contactName: string, companyPhone: string): string {
  const first = firstNameTokenFromAdminName(contactName);
  const last4 = last4PhoneDigits(companyPhone);
  return `${first}${last4}`;
}
