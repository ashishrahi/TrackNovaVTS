import { Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useEffect } from "react";

const ProtectedRoute = ({ children }) => {
  const { accessToken, navigateTo } = useSelector(
    (state: RootState) => state?.authSlice?.saasLoginToken
  )
 

  const navigate = useNavigate();
  useEffect(()=>{
    // const page = sessionStorage.getItem("currentPath")
    if(navigateTo){
        navigate( navigateTo, {replace: true});
    }
    
  }, [navigateTo])
  // Redirect to /login if not logged in
  if (!accessToken) {
    console.log("access token not preset", accessToken)
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
