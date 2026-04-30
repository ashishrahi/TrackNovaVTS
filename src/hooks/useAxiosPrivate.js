/** @deprecated Legacy hook; interceptor ownership moved to src/utils/Url.ts. */
import { useEffect } from "react";
import useRefreshToken from "./useRefreshToken";
import api from "../utils/Url";
import { useSelector } from "react-redux";

async function useAxiosPrivate(){

    // to generate refreshToken fn
    const accessToken = useSelector((state)=> state?.authSlice?.authUserData?.token)
    console.log("AccessToekn from state", accessToken)
    const refresh = useRefreshToken();
    useEffect(()=>{
        // it ensures every request has a accessToken 
        const requestIntercept = api.interceptors.response.use(
           // first arugument
            config => { 
                if(!config.headers["Authorization"]){
                    config.headers["Authorization"] = `Bearer ${accessToken}`
                }
                console.log("🚀 Request Config Headers:", config.headers);
                return config;
            },
            // 2nd argument
            (error) => Promise.reject(error)
        );

        // it runs after response got 403 status
        const responseIntercept = api.interceptors.response.use(
            response => response,
            async (error)=> {
                const prevRequest = error?.config;
                if(error?.response?.status === 403 && !prevRequest?.sent){
                    // basically we again hit the request with freshAccessToken
                    prevRequest.sent = true;
                    const newAccessToken = await refresh();
                    console.log("NewAccessToken", newAccessToken)
                    prevRequest.headers["Authorization"] = `Bearer ${newAccessToken}`
                    // again making call with updated token
                    return api(prevRequest);
                }
                return Promise.reject(error);
            }
        );
        return ()=>{
            api.interceptors.response.eject(responseIntercept);
            api.interceptors.response.eject(requestIntercept);

        }
    }, [ accessToken, refresh ])
    return api;
}

export default useAxiosPrivate;