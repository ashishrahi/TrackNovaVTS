import { configureStore } from "@reduxjs/toolkit";
import appStateSlice from "./features/appStateSlice";
import  authSliceReducer  from "./features/authSlice";
export const store = configureStore({
  reducer: {
    appState: appStateSlice,
    authSlice : authSliceReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;