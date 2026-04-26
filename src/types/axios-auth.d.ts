import "axios";

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    /** If true, 401 on this request does not trigger /v2/auth/refresh (avoids refresh loops). */
    skipAuthRefresh?: boolean;
    /** If true, this request was already retried after a successful refresh. */
    _authRetriedAfterRefresh?: boolean;
  }
}
