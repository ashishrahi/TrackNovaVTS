import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useEffect } from "react";
import {
  addAuthData,
  addSaaSLoginToken,
  removeAuthData,
  removeLoggedInUser,
  removeSaasLoginToken,
} from "../redux/features/authSlice.js";
import { resetTenantBranding } from "../redux/features/tenantBrandingSlice.js";
import { store } from "../redux/store.js";
import { extractTokenBundle } from "../api/authPayload";
import {
  getApiBaseUrl,
  getBotApiBaseUrl,
  getNodeApiBaseUrl,
  getGlobalApiV1Url,
} from "../config/env";

/**
 * @deprecated Use getApiBaseUrl() — kept for string concatenation in legacy pages.
 */
export const HOST_URL = getApiBaseUrl();

export const Bot_URL = getBotApiBaseUrl();
export const NodeApi_URL = getNodeApiBaseUrl();
export const GLOBAL_URL = getGlobalApiV1Url();

export const Chat = axios.create({
  baseURL: Bot_URL,
});

export const Node = axios.create({
  baseURL: NodeApi_URL,
});

const api = axios.create({
  baseURL: HOST_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

/** Single-flight: concurrent 401s await one /v2/auth/refresh. */
let refreshInFlight: Promise<unknown> | null = null;

let logoutOnceInProgress = false;

function performClientLogout() {
  if (logoutOnceInProgress) return;
  logoutOnceInProgress = true;
  const dispatch = store.dispatch;
  dispatch(removeAuthData());
  dispatch(removeLoggedInUser());
  dispatch(removeSaasLoginToken());
  dispatch(resetTenantBranding());
  try {
    localStorage.setItem("loginSuccessStatus", "false");
    localStorage.setItem("isLoggedIn", "false");
  } catch {
    // ignore
  }
  try {
    sessionStorage.clear();
  } catch {
    // ignore
  }
  try {
    localStorage.clear();
  } catch {
    // ignore
  }
  window.location.href = "/login";
}

/**
 * Runs one refresh, updates Redux, resolves with API body.
 * @throws {AxiosError | Error} on network / invalid session / malformed payload
 */
export async function runSessionRefresh(): Promise<unknown> {
  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      const res = await api.post<unknown>("/v2/auth/refresh", undefined, {
        skipAuthRefresh: true,
      } as InternalAxiosRequestConfig);
      const body = res.data;
      const bundle = extractTokenBundle(
        body as Parameters<typeof extractTokenBundle>[0]
      );
      if (!bundle?.accessToken) {
        throw new Error("Session refresh: missing access token in response");
      }
      const full = body as { data?: unknown };
      store.dispatch(addAuthData((full as { data?: unknown }).data ?? null));
      store.dispatch(
        addSaaSLoginToken({
          accessToken: bundle.accessToken,
          navigateTo: bundle.navigateTo,
          role: bundle.role,
          username: bundle.username,
        })
      );
      return body;
    })().finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
}

function isRefreshEndpoint(config: InternalAxiosRequestConfig) {
  const u = String(config?.url || "");
  return u.includes("/v2/auth/refresh");
}

// --- Legacy: sessionStorage "token" (same API base as VITE_API_BASE) ---

const sessionTokenApi = axios.create({
  baseURL: HOST_URL,
  headers: { "Content-Type": "application/json" },
});

sessionTokenApi.interceptors.request.use(
  (config) => {
    const raw = sessionStorage.getItem("token");
    const token = raw?.replace(/^"(.*)"$/, "$1");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

sessionTokenApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // keep legacy pages in control; no hard redirect
    }
    return Promise.reject(error);
  }
);

/** @deprecated Use default `api` (SaaS) where possible. Same base URL as `api`. */
export const api2 = sessionTokenApi;
export const apiSession = sessionTokenApi;

// Default export: primary authenticated client (useAxiosPrivate attaches SaaS access token)
export function useAxiosPrivate() {
  useEffect(() => {
    const requestIntercept = api.interceptors.request.use(
      (config) => {
        const token = store.getState().authSlice?.saasLoginToken?.accessToken;
        if (
          token &&
          !config.headers?.Authorization &&
          !config.headers?.authorization
        ) {
          config.headers = config.headers ?? {};
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseIntercept = api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const status = error.response?.status;
        const original = error.config as InternalAxiosRequestConfig;

        if (status !== 401 || !original) {
          return Promise.reject(error);
        }

        if (original.skipAuthRefresh || isRefreshEndpoint(original)) {
          return Promise.reject(error);
        }

        if (original._authRetriedAfterRefresh) {
          performClientLogout();
          return Promise.reject(error);
        }

        try {
          await runSessionRefresh();
          const latest =
            store.getState().authSlice?.saasLoginToken?.accessToken;
          original._authRetriedAfterRefresh = true;
          if (latest) {
            original.headers = original.headers ?? {};
            original.headers["Authorization"] = `Bearer ${latest}`;
          }
          return api.request(original);
        } catch (refreshErr) {
          if (import.meta.env.DEV) {
            console.error("Session refresh failed:", refreshErr);
          }
          performClientLogout();
          return Promise.reject(refreshErr);
        }
      }
    );

    return () => {
      api.interceptors.request.eject(requestIntercept);
      api.interceptors.response.eject(responseIntercept);
    };
  }, []);
  return null;
}

export default api;
