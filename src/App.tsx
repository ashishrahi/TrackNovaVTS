import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Suspense, useEffect } from "react";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import Company from "./pages/Company/Company";
import EditCompany from "./pages/Company/EditCompany";
import CompanyMaster from "./pages/Company/CompanyMaster";
import CreateCompany from "./pages/Company/CreateCompany";
import ViewCompany from "./pages/Company/ViewCompany";
import PublicCompanySignupPage from "./pages/public/PublicCompanySignupPage";
import SignupSuccessPage from "./pages/public/SignupSuccessPage";
import SaaS_Login from "./loginPage/SaaS_Login";
import ForgotPassword from "./loginPage/Forgot-Password.tsx";
import ResetPassword from "./loginPage/ResetPassword.tsx";
import ProtectedRoute from "./components/protected-routes/ProtectedRoute.tsx";
import PublicLayout from "./components/public/PublicLayout";
import Loading from "./components/Loading/Loading";
import {
  HomeLandingPage,
  PublicAboutPage,
  PublicContactPage,
  PublicDemoPage,
  PublicFeaturesPage,
  PublicPricingPage,
} from "./routes/lazyPages";

// import ProtectedRoute from "./components/protected-routes/ProtectedRoutes.tsx";

function App() {
  const { message: loginMessage } = useSelector(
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

        {/** Company management (SuperAdmin / internal). Detailed wizard: create + edit. */}
        <Route
          path="/company"
          element={
            <ProtectedRoute>
              <Company />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="list" replace />} />
          <Route path="list" element={<CompanyMaster />} />
          <Route path="create" element={<CreateCompany />} />
          <Route path="edit/:id" element={<EditCompany />} />
          <Route path="view/:id" element={<ViewCompany />} />
        </Route>

        {/* Login Route */}
        {/* <Route path="/login" element={<Login_Page1 />} /> */}
        <Route path="/login" element={<SaaS_Login />} />
        

        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/reset-password/" element={<ResetPassword />} />

        <Route path="/" element={<PublicLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<Loading />}>
                <HomeLandingPage />
              </Suspense>
            }
          />
          <Route
            path="pricing"
            element={
              <Suspense fallback={<Loading />}>
                <PublicPricingPage />
              </Suspense>
            }
          />
          <Route
            path="features"
            element={
              <Suspense fallback={<Loading />}>
                <PublicFeaturesPage />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<Loading />}>
                <PublicAboutPage />
              </Suspense>
            }
          />
          <Route
            path="contact"
            element={
              <Suspense fallback={<Loading />}>
                <PublicContactPage />
              </Suspense>
            }
          />
          <Route
            path="demo"
            element={
              <Suspense fallback={<Loading />}>
                <PublicDemoPage />
              </Suspense>
            }
          />
          <Route
            path="signup-success"
            element={<SignupSuccessPage />}
          />
          <Route path="signup" element={<PublicCompanySignupPage />} />
        </Route>

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {routes}
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;


