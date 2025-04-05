import { createSlice } from "@reduxjs/toolkit";

export interface AuthDataState {
    authUserData: {
        token: string | null;
        expiration?: string | null;
        isSuccess: boolean;
        message: string;
        data: any;
        // userId:string | null;
        // userPermissions:string[];
    },
    loggedInUser: any,
    saasLoginToken: any,
}

const initialState: AuthDataState = {
    authUserData: {
        token: "",
        expiration: "",
        isSuccess: false,
        message: "",
        data: null,
    },
    loggedInUser: {},
    saasLoginToken: {}
}
export const authSlice = createSlice({
    name: "authSlice",
    initialState,
    reducers: {
        addAuthData: (state, action) => {
            state.authUserData = action.payload;
        },
        removeAuthData: (state) => {
            state.authUserData = { token: null, expiration: null, isSuccess: false, message: "", data: null };

        },
        updateAccessToken: (state, action) => {
            console.log("from redux", action?.payload)
            state.authUserData.token = action.payload || null;
        },
        loggedInUserData: (state, action) => {
            state.loggedInUser = action.payload;
        },
        removeLoggedInUser: (state) => {
            state.loggedInUser = null;
        },
        addSaaSLoginToken: (state, action) => {
            state.saasLoginToken = action.payload;
        },
        removeSaasLoginToken : (state) => {
            state.saasLoginToken = {};
        }

    }
})

export const { addAuthData, removeAuthData, updateAccessToken, loggedInUserData, removeLoggedInUser, addSaaSLoginToken, removeSaasLoginToken } = authSlice.actions;
export default authSlice.reducer