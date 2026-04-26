import { runSessionRefresh } from "../utils/Url";

/**
 * @returns {() => Promise<unknown>} Rejects on refresh failure (no more silent `null`). Uses single-flight with other callers.
 */
function useRefreshToken() {
  return async function refresh() {
    return runSessionRefresh();
  };
}

export default useRefreshToken;
