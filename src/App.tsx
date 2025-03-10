import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

function App() {
  const { isSuccess: loginSuccessStatus, message: loginMessage } = useSelector(
    (state: any) => state?.authSlice?.authUserData || {}
  );


  useEffect(()=>{
    const loginStatus = localStorage.getItem("loginSuccessStatus")

    if(loginStatus == "true"){
      toast.success(loginMessage);
      localStorage.setItem("loginSuccessStatus", "false")
    }
  }, [loginMessage]);

//   useEffect(()=>{
//     if(showLoginSuccessMessage){
//       toast.success(loginMessage);
//       setShowLoginSuccessMessage(false);
//       sessionStorage.setItem("showLoginMessage", "false");
//     }
//   }, [showLoginSuccessMessage]);



  // ✅ Step 1: Show success message only when loginSuccessStatus changes (not on re-renders)
 

  // ✅ Step 2: Reset session flag when user navigates away from `/home`
  // useEffect(() => {
  //   if (location.pathname !== "/home") {
  //     sessionStorage.removeItem("loginSuccessShown"); // Allow success message again on next login
  //   }
  // }, [location.pathname]);

  // // ✅ Step 2: Show toast message and reset status
  // useEffect(() => {
  //   if (showLoginSuccessMessage) {
  //     toast.success(loginMessage);
  //     sessionStorage.setItem("loginSuccessStatus", "false"); // Reset flag
  //     setShowLoginSuccessMessage(false);
  //   }
  // }, [showLoginSuccessMessage]);

  return (
    <BrowserRouter>
      {/* <ToastContainer /> */}
      <Routes>
        <Route path="/" element={<MainLayout />}>{routes}</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
