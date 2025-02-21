import { createSlice } from "@reduxjs/toolkit";

export interface AuthDataState  {
    authUserData : {
        // userName:string | null;
        // userId:string | null;
        // userPermissions:string[];
    }
}

const initialState: AuthDataState = {
    authUserData : {
        // userName: null,
        // userId: null,
        // userPermissions: []
    }
}

export const authSlice = createSlice({
    name: "authSlice",
    initialState,
    reducers : {
        addAuthData : (state, action) => {
            state.authUserData = action.payload;
        },
        removeAuthData: (state, action)=>{
            state.authUserData = {};
        }
        // addLoginStatus: (state, action)=>{
        //     state.authUserData.loginSuccess = action.payload.status;
        // }
    }
})

export const { addAuthData, removeAuthData } = authSlice.actions;
export default authSlice.reducer