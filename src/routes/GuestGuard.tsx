import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const GuestGuard = () => {
  const isLoggedIn = useSelector((state: any) => state.authSlice.authUserData?.token);

  return isLoggedIn ? <Navigate to="/home" replace /> : <Outlet />;
};

export default GuestGuard;
