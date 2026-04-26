import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTenantBranding } from "../redux/features/tenantBrandingSlice";
import { RootState } from "../redux/store";
import api from "../utils/Url";
import { getApiErrorMessage } from "../api/errorMessage";
import { getTenantDefaultCompanyName } from "../config/env";

/**
 * Fetches optional tenant UI branding (GET /v2/tenant/branding).
 * Skipped for SuperAdmin (platform branding stays TrackNova in the UI).
 * Safe no-op on 404 / network error — leaves defaults and `loaded` false.
 */
export function useLoadTenantBranding() {
  const dispatch = useDispatch();
  const didRun = useRef(false);
  const token = useSelector((s: RootState) => s.authSlice?.saasLoginToken?.accessToken);
  const role = useSelector((s: RootState) => s.authSlice?.saasLoginToken?.role as string | undefined);

  useEffect(() => {
    if (!token) return;
    if (role === "SuperAdmin") {
      if (!didRun.current) didRun.current = true;
      return;
    }
    if (didRun.current) return;
    didRun.current = true;
    (async () => {
      try {
        const { data: body } = await api.get<Record<string, unknown>>("/v2/tenant/branding");
        if (!body || (body as { isSuccess?: boolean }).isSuccess === false) {
          return;
        }
        const d = (body as { data?: Record<string, unknown> }).data ?? body;
        if (!d || typeof d !== "object") return;
        const companyName =
          (typeof d.companyName === "string" && d.companyName) ||
          (typeof d.tenantName === "string" && d.tenantName) ||
          getTenantDefaultCompanyName();
        const rawLogo = typeof d.logoUrl === "string" ? d.logoUrl : typeof d.logo === "string" ? d.logo : "";
        const logoUrl = rawLogo.trim() || null;
        const primaryColor =
          typeof d.primaryColor === "string" && d.primaryColor.trim() ? d.primaryColor.trim() : null;
        const supportEmail =
          typeof d.supportEmail === "string" && d.supportEmail.trim() ? d.supportEmail.trim() : null;
        const defaultSupportEmail =
          typeof d.defaultSupportEmail === "string" && d.defaultSupportEmail.trim()
            ? d.defaultSupportEmail.trim()
            : null;
        const themeMode = ["light", "dark", "auto"].includes(d.themeMode as string)
          ? (d.themeMode as "light" | "dark" | "auto")
          : null;
        dispatch(
          setTenantBranding({
            companyName,
            logoUrl,
            primaryColor,
            supportEmail,
            defaultSupportEmail,
            themeMode,
          })
        );
        if (primaryColor) {
          document.documentElement.style.setProperty("--tenant-primary", primaryColor);
        } else {
          document.documentElement.style.removeProperty("--tenant-primary");
        }
      } catch (e) {
        console.debug("tenant branding (optional):", getApiErrorMessage(e, "unavailable"));
      }
    })();
  }, [dispatch, token, role]);
}
