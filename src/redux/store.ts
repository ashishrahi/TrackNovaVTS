import { configureStore } from "@reduxjs/toolkit";
import appStateSlice from "./features/appStateSlice";
import  authSliceReducer  from "./features/authSlice";
import dashboardSliceReducer from "./features/dashboardSlice";
import companySliceReducer from "./features/companySlice";
import tenantBrandingReducer from "./features/tenantBrandingSlice";
export const store = configureStore({
  reducer: {
    appState: appStateSlice,
    authSlice : authSliceReducer,
    dashboardSlice: dashboardSliceReducer,
    companySlice: companySliceReducer,
    tenantBranding: tenantBrandingReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;