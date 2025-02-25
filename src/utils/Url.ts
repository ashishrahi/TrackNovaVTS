import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useRefreshToken from "../hooks/useRefreshToken.js";
import { useEffect } from "react";

export const HOST_URL = "http://localhost:5000/api/";
export const Bot_URL = "http://103.12.1.132:8171/";
export const NodeApi_URL = "http://103.12.1.132:8204/api/";

export const Chat = axios.create({
  baseURL: Bot_URL,
});

export const Node = axios.create({
  baseURL: NodeApi_URL,
});

const api = axios.create({
  baseURL: HOST_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // Ensures cookies like refreshToken are sent
});

// ✅ Hook to Attach Token Dynamically (Runs Only Once in `App.js`)
export function useAxiosPrivate() {
  const accessToken = useSelector((state) => state?.authSlice?.authUserData?.token);
  const refresh = useRefreshToken();

  useEffect(() => {
    console.log("🚀 useAxiosPrivate Hook Mounted");

    const requestIntercept = api.interceptors.request.use(
      (config) => {
        if (!config.headers["Authorization"] && accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        console.log("🔍 Request Headers (Updated):", config.headers);
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseIntercept = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config;
        if (error?.response?.StatusCode === 401 && !prevRequest?.sent) {
          prevRequest.sent = true;
          const newAccessToken = await refresh();
          console.log("🔄 New Access Token:", newAccessToken);
          prevRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return api(prevRequest);
        }
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.request.eject(requestIntercept);
      api.interceptors.response.eject(responseIntercept);
    };
  }, [accessToken, refresh]);

  return null;
}

// ✅ Logout Function
function Logout() {
  localStorage.clear();
  sessionStorage.clear();
  toast.success("Token expired. Logging out...");
  const navigate = useNavigate();
  navigate("/");
}

export default api;
