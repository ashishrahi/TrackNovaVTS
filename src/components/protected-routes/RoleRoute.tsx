import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

type Props = {
  children: ReactNode;
  /** Allowed SaaS roles from `v2/auth/signin` (stored on `saasLoginToken.role`) */
  allowedRoles: string[];
  /** Where to send users who lack permission (default: app home) */
  fallbackTo?: string;
};

/**
 * Enforces a role from the v2 SaaS session before rendering children.
 * Use after `ProtectedRoute` / when an access token is required.
 */
const RoleRoute = ({ children, allowedRoles, fallbackTo = "/home" }: Props) => {
  const role = useSelector(
    (state: RootState) => state?.authSlice?.saasLoginToken?.role as string | undefined
  );

  if (role == null || role === "") {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(role)) {
    return <Navigate to={fallbackTo} replace />;
  }
  return <>{children}</>;
};

export default RoleRoute;
