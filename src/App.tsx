import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Login_Page1 from "./loginPage/Login_Page1";

function App() {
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

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        {/* <Route path="/login" element={<Login_Page1 />}></Route> */}
        <Route path="/" element={<MainLayout />}>{routes}</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
