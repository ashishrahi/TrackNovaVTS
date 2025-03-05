import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const AuthGuard = () => {
  const isLoggedIn = useSelector((state: any) => state.authSlice.authUserData?.token);

  return isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
};

export default AuthGuard;
