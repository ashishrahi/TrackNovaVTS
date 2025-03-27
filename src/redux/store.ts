import { configureStore } from "@reduxjs/toolkit";
import appStateSlice from "./features/appStateSlice";
import  authSliceReducer  from "./features/authSlice";
import dashboardSliceReducer from "./features/dashboardSlice";
import companySliceReducer from "./features/companySlice";
export const store = configureStore({
  reducer: {
    appState: appStateSlice,
    authSlice : authSliceReducer,
    dashboardSlice: dashboardSliceReducer,
    companySlice: companySliceReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;