import { useEffect } from "react";
import useRefreshToken from "./useRefreshToken";
import api from "../utils/Url";
import { useSelector } from "react-redux";

async function useAxiosPrivate(){
    // to generate refreshToken fn
    const accessToken = useSelector((state)=> state?.authSlice?.authUserData?.token)
    const refresh = useRefreshToken();
    useEffect(()=>{
        // it ensures every request has a accessToken 
        const requestIntercept = api.interceptors.response.use(
           // first arugument
            config => { 
                if(!config.headers["Authorization"]){
                    config.headers["Authorization"] = `Bearer ${accessToken}`
                }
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
                    prevRequest.headers["Authorization"] = `Bearer ${newAccessToken}`
                    // again making call with updated token
                    return axiosPrivate(prevRequest);
                }
                return Promise.reject(error);
            }
        );
        return ()=>{
            api.interceptors.response.eject(responseIntercept);
            api.interceptors.response.eject(requestIntercept);

        }
    }, [ accessToken, refresh ])

}

export default useAxiosPrivate;