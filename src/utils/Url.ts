import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import useRefreshToken from "../hooks/useRefreshToken.js";
import { useEffect } from "react";
import { addAuthData, addSaaSLoginToken, removeAuthData, removeLoggedInUser, removeSaasLoginToken } from "../redux/features/authSlice.js";
import { RootState } from "../redux/store.js";


// export const HOST_URL = "http://localhost:5000/api/";
export const HOST_URL = "http://160.25.62.109:8153/api/";
export const Bot_URL = "http://103.12.1.132:8171/";
export const NodeApi_URL = "http://103.12.1.132:8204/api/";
export const GLOBAL_URL = "http://localhost:5000/api/v1";

export const Chat = axios.create({
  baseURL: Bot_URL,
});

export const Node = axios.create({
  baseURL: NodeApi_URL,
  // baseURL: HOST_URL,
});

const api = axios.create({
  baseURL: HOST_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // Ensures cookies like refreshToken are sent
});
// const global_api = axios.create({
//   baseURL: GLOBAL_URL,
//   headers: { "Content-Type": "application/json" },
//   withCredentials: true, // Ensures cookies like refreshToken are sent
// });

// (Runs Only Once in `App.js`)
export function useAxiosPrivate() {

  // const accessToken = useSelector((state: any) => state?.authSlice?.authUserData?.token);
  // const accessToken = useSelector((state: RootState) => state?.authSlice.authUserData.token);
  const accessToken = useSelector((state: RootState) => state?.authSlice?.saasLoginToken?.accessToken);
  const refresh = useRefreshToken();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!accessToken) return;
    const requestIntercept = api.interceptors.request.use(
      (config) => {
        if (!config.headers["Authorization"] && accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        // console.log("🔍 Before Setting Headers:", config.headers); // Debugging before setting

        // console.log("✅ After Setting Headers:", config.headers); // Debugging after setting
        // } else {
        //   console.warn("⚠️ No Access Token Found!");
        // }
        return config;
      },
      (error) => Promise.reject(error).catch((error)=>{console.log(error)})
    );

    const responseIntercept = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config;
        if (error?.response?.status === 401 && !prevRequest?.sent) {
          try {
            console.log("🔄 Access Token Expired, Fetching New rgdfgg Token...");
            prevRequest.sent = true;
            const data = await refresh(); // for getting new pair of tokens
            const { token, navigateTo, role} = data?.data;
            console.table({accessToken: token, navigateTo});
            if (!token) throw new Error("Refresh failed");
  
            console.log("token when intercerter", data?.data?.token)
            dispatch(addAuthData(data?.data || null));
            dispatch(addSaaSLoginToken({accessToken: token, navigateTo, role}));
            prevRequest.headers["Authorization"] = `Bearer ${data?.data?.token}`;
            return api(prevRequest);
          } catch (error) {
            console.error("🔴 Refresh token expired or failed:", error);

            // Clear all auth-related Redux state
            dispatch(removeAuthData()); // <-- Create this action in your authSlice
            dispatch(removeLoggedInUser()); // <-- Create this action in your authSlice
            dispatch(removeSaasLoginToken()); // <-- Create this action in your authSlice
    
            // Clear localStorage/sessionStorage if needed
            localStorage.clear();
            sessionStorage.clear();
    
            // Redirect user to login page
            window.location.href = "/login"; // 
          }


        }
        
      }
    );

    return () => {
      api.interceptors.request.eject(requestIntercept);
      api.interceptors.response.eject(responseIntercept);
    };
  }, [accessToken, refresh, dispatch]);

  return null;
}

// ✅ Logout Function
// function Logout() {
//   localStorage.clear();
//   sessionStorage.clear();
//   toast.success("Token expired. Logging out...");
//   const navigate = useNavigate();
//   navigate("/");
// }

export default api;
