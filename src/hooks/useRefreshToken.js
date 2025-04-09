import api from "../utils/Url"
// import { useDispatch } from "react-redux"
// import { useAxiosPrivate } from "../utils/Url";
// import { updateAccessToken, addAuthData } from "../redux/features/authSlice.js";

// it will return refresh fb which return accessToken and backend send refresh token in httpOnly cookie
function useRefreshToken(){
    // const dispatch = useDispatch();

    const refresh = async ()=>{
        try {
            const response = await api.get("/v2/auth/refresh", {
                withCredentials: true // for sending httpOnly cookie
            })
            // in response with get refresh token and accessToken
            // now we update new access token to redux store
            
            if(!response){
                console.log("refresh route called but no data.")
                return;
            }
            console.log("for generating new data", response?.data);
            // console.log("token only",response.data.data.token)
            // dispatch(addAuthData(response?.data))
            // dispatch(updateAccessToken(response?.data?.data?.token))
            // return response?.data?.data?.token
            return response?.data
        } catch (error) {
            console.log(error.message);
            return null;
        }
    }
    return  refresh;
}

export default useRefreshToken;