import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
// import api, { useAxiosPrivate } from "./utils/Url";
// import LoginPage from "./loginPage/LoginPage";
// import { Provider } from "react-redux";


import { toast, ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Login_Page1 from "./loginPage/Login_Page1";
// import { addAuthData } from "./redux/features/authSlice";
// import { useDispatch } from "react-redux";
// import { addAuthData } from "./redux/features/authSlice";
// import { useNavigate } from "react-router-dom";

function App() {

  // useAxiosPrivate();
   // so that axios intercept can do their work
  // const dispatch = useDispatch();
  const [showLoginSuccessMessage, setShowLoginSuccessMessage] = useState(false);

  // const dispatch = useDispatch();

  // const navigate = useNavigate();

  const { isSuccess: loginSuccessStatus, message: loginMessage } = useSelector(
    (state: any) => state?.authSlice?.authUserData || {}
  );

  // ✅ Step 2: Set sessionStorage only if login success
  useEffect(() => {
    if (showLoginSuccessMessage && localStorage.getItem("loginSuccessStatus") === "true") {
      toast.success(loginMessage);
      localStorage.setItem("loginSuccessStatus", "false");
      setShowLoginSuccessMessage(false);
      // setShowLoginSuccessMessage(true);
    }
  }, [showLoginSuccessMessage]);

  useEffect(()=>{
    if (localStorage.getItem("loginSuccessStatus") === "true") {
      setShowLoginSuccessMessage(true)
    }
  },[showLoginSuccessMessage, localStorage.getItem("loginSuccessStatus")])
  

  // useEffect(()=>{
  //   async function reloadVerifyUser(){
  //     try {
  //       const response:any = await api.get("Auth/Refresh")
  //       // console.log("response when user reload the page", response)
  //       if (response?.data?.data?.token) {
  //         dispatch(addAuthData(response.data.data)); // Store full user data
  //       }
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   } 
  //   reloadVerifyUser()
  //   // .then(() => {
  //   //   console.log("Token refreshed Before Initial Requests");
  //   // });;
  // }, [dispatch])


  return (
    <BrowserRouter>
        <ToastContainer />
        <Routes>
          {/* <Route path="/" element={<Login_Page1 />}></Route> */}
          <Route path="/" element={<MainLayout/>} >
            {routes}
          </Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
