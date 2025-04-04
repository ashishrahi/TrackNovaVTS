import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
import useRefreshToken from "../hooks/useRefreshToken.js";
import { useEffect } from "react";
import { addAuthData } from "../redux/features/authSlice.js";
import { RootState } from "../redux/store.js";
// import { store } from "../redux/store.ts"
export const HOST_URL = "http://localhost:5000/api/";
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
  const dispatch = useDispatch()

  useEffect(() => {
    console.log("🚀 useAxiosPrivate Hook Mounted");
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
          console.log("🔄 Access Token Expired, Fetching New rgdfgg Token...");
          prevRequest.sent = true;



          const data = await refresh();
          console.log("data is", data)
          if (!data?.data?.token) {
            return Promise.reject(error);
          }
          console.log("token when intercerter", data?.data?.token)
          dispatch(addAuthData(data?.data || null));
          // console.log("user data in interceptor",newAccessToken)
          // console.log("🔄 New Access Token:", newAccessToken);
          prevRequest.headers["Authorization"] = `Bearer ${data?.data?.token}`;
          return api(prevRequest);
        }
        return Promise.reject(error);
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
