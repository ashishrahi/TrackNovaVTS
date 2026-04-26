import { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { BRAND } from "../config/brand";
import { getTenantDefaultCompanyName } from "../config/env";
import trackNovaLogo from "../assets/images/tracknova.jpg";

const fallbackLogoSrc = trackNovaLogo as string;

/**
 * Effective dashboard branding: TrackNova for SuperAdmin; otherwise tenant
 * name and optional logo from Redux. When no logo URL is set, the UI should use
 * a letter avatar (see BrandLogoOrInitial), not a platform logo.
 */
export function useAppBranding() {
  const role = useSelector(
    (s: RootState) => s.authSlice?.saasLoginToken?.role as string | undefined
  );
  const tenant = useSelector((s: RootState) => s.tenantBranding);

  return useMemo(() => {
    const isSuperAdmin = role === "SuperAdmin";
    if (isSuperAdmin) {
      return {
        companyName: BRAND.name,
        logoSrc: fallbackLogoSrc,
        primaryColor: null,
        isSuperAdmin: true,
      } as const;
    }
    const logoSrc = (tenant.logoUrl && String(tenant.logoUrl).trim()) || null;
    const companyName =
      (tenant.companyName && String(tenant.companyName).trim()) ||
      getTenantDefaultCompanyName();
    return {
      companyName,
      logoSrc,
      primaryColor: tenant.primaryColor,
      isSuperAdmin: false,
    } as const;
  }, [role, tenant.companyName, tenant.logoUrl, tenant.primaryColor, tenant.loaded]);
}
