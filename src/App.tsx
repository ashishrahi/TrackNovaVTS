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
  }, [loginMessage, loginSuccessStatus]);

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<MainLayout />}>{routes}</Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
