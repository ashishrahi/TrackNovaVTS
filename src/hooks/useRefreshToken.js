import api from "../utils/Url"
import { useDispatch } from "react-redux"
import { updateAccessToken } from "../redux/features/authSlice.js";

// it will return refresh fb which return accessToken and backend send refresh token in httpOnly cookie
function useRefreshToken(){
    const dispatch = useDispatch();
    

    const refresh = async ()=>{
        try {
            const response = await api.get("Auth/Refresh", {
                withCredentials: true // for sending httpOnly cookie
            })
            // in response with get refresh token and accessToken
            // now we update new access token to redux store
            dispatch(updateAccessToken(response?.data?.accessToken))
            return response?.data?.accessToken
        } catch (error) {
            console.log(error.message);
            return null;
        }
    }
    return  refresh;
}

export default useRefreshToken;