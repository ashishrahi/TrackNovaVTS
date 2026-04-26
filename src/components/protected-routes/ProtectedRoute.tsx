import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { type ReactNode } from "react";

/**
 * Post-login and session-refresh navigation is handled in `SaaS_Login` and `main` —
 * this guard only enforces a valid access token so deep links keep working.
 */
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { accessToken } = useSelector(
    (state: RootState) => state?.authSlice?.saasLoginToken
  );

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
