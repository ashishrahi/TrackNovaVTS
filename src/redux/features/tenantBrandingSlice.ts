import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getTenantDefaultCompanyName } from "../../config/env";

export type TenantBranding = {
  companyName: string;
  logoUrl: string | null;
  /** CSS primary for headers / accents */
  primaryColor: string | null;
  /** Shown in support flows; null = use company default email in UI if needed */
  supportEmail: string | null;
  defaultSupportEmail: string | null;
  /** optional MUI theme mode hint */
  themeMode: "light" | "dark" | "auto" | null;
  loaded: boolean;
};

const initialState: TenantBranding = {
  companyName: getTenantDefaultCompanyName(),
  logoUrl: null,
  primaryColor: null,
  supportEmail: null,
  defaultSupportEmail: null,
  themeMode: null,
  loaded: false,
};

const tenantBrandingSlice = createSlice({
  name: "tenantBranding",
  initialState,
  reducers: {
    setTenantBranding: (state, action: PayloadAction<Partial<TenantBranding>>) => {
      const p = action.payload;
      if (p.companyName != null) state.companyName = p.companyName;
      if (p.logoUrl !== undefined) state.logoUrl = p.logoUrl;
      if (p.primaryColor !== undefined) state.primaryColor = p.primaryColor;
      if (p.supportEmail !== undefined) state.supportEmail = p.supportEmail;
      if (p.defaultSupportEmail !== undefined) state.defaultSupportEmail = p.defaultSupportEmail;
      if (p.themeMode !== undefined) state.themeMode = p.themeMode;
      state.loaded = true;
    },
    resetTenantBranding: () => initialState,
  },
});

export const { setTenantBranding, resetTenantBranding } = tenantBrandingSlice.actions;
export default tenantBrandingSlice.reducer;
