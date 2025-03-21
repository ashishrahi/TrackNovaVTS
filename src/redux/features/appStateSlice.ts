import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type appState = {
  appState: any;
};

const initialState: appState = {
  appState: null
};

export const appStateSlice = createSlice({
  name: "appState",
  initialState,
  reducers: {
    setAppState: (state, action) => {
      state.appState = action.payload;
    }
  }
});

export const { setAppState } = appStateSlice.actions;

export default appStateSlice.reducer;