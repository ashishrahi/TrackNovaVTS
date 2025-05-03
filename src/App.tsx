import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { setAppState } from "./redux/features/appStateSlice";
import Login_Page1 from "./loginPage/Login_Page1";
import Company from "./pages/Company/Company";
import EditCompany from "./pages/Company/EditCompany";
import CompanyMaster from "./pages/Company/CompanyMaster";
import CreateCompany from "./pages/Company/CreateCompany";
import ViewCompany from "./pages/Company/ViewCompany";
import SaaS_Login from "./loginPage/SaaS_Login";
import Loading from './components/Loading/Loading.tsx'
import ForgotPassword from "./loginPage/Forgot-Password.tsx";
import ResetPassword from "./loginPage/ResetPassword.tsx";
import ProtectedRoute from "./components/protected-routes/ProtectedRoute.tsx";
import { RootState } from "./redux/store.ts";

// import ProtectedRoute from "./components/protected-routes/ProtectedRoutes.tsx";

function App() {

  const dispatch = useDispatch();

  const { isSuccess: loginSuccessStatus, message: loginMessage } = useSelector(
    (state: any) => state?.authSlice?.authUserData || {}
  );



  // ✅ Show toast only once after login success
  useEffect(() => {
    const loginStatus = localStorage.getItem("loginSuccessStatus");

    if (loginStatus === "true") {
      toast.success(loginMessage);
      localStorage.setItem("loginSuccessStatus", "false"); // Reset after showing toast
    }
  }, [loginMessage]);


  // if (!loginSuccessStatus) {
  //   return <Navigate to="/login" replace/>;
  // }


  // console.log("routes", routes)
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        {/* For SuperAdmin Route Only  */}

        <Route path="/company" element={
          <ProtectedRoute> 
            <Company /> 
          </ProtectedRoute>
        }>
          <Route index element={<CompanyMaster/>} /> {/* Default component for /company */}
          <Route path="edit" element={<EditCompany />} />
          <Route path="view" element={<ViewCompany />} />
          <Route path="create" element={<CreateCompany />} />
        </Route>

        {/* Login Route */}
        {/* <Route path="/login" element={<Login_Page1 />} /> */}
        <Route path="/login" element={<SaaS_Login />} />
        

        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/" element={<ResetPassword />} />

        {/* Company specific route */}

        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout /> 
          </ProtectedRoute>
        }>{routes}</Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;


