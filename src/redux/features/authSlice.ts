import { createSlice } from "@reduxjs/toolkit";

export interface AuthDataState  {
    authUserData : {
        token:string | null;
        expiration?: string| null;
        isSuccess: boolean;
        message: string;
        data: any;
        // userId:string | null;
        // userPermissions:string[];
    }
}

const initialState: AuthDataState = {
    authUserData : {
        token: "",
        expiration: "",
        isSuccess: false,
        message: "",
        data: null,
    }
}

export const authSlice = createSlice({
    name: "authSlice",
    initialState,
    reducers : {
        addAuthData : (state, action) => {
            state.authUserData = action.payload;
        },
        removeAuthData: (state)=>{
            state.authUserData = { token: null, expiration: null, isSuccess: false, message: "", data: null };

        },
        updateAccessToken: (state, action) => {
            console.log("from redux",action?.payload)
            state.authUserData.token = action.payload || null;
        }
        
    }
})

export const { addAuthData, removeAuthData, updateAccessToken } = authSlice.actions;
export default authSlice.reducer