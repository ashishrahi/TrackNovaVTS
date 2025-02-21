import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";

// import LoginPage from "./loginPage/LoginPage";
// import { Provider } from "react-redux";


import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

function App() {

  const [loginSuccess, setLoginSuccess] = useState(0)
  // const navigate = useNavigate();

  const loginSuccessStatus = useSelector((state: any)=> state?.authSlice?.
   authUserData?.status
  );

  // const authSliceData = useSelector((state: any)=> state?.authSlice?.
  //  authUserData?.data
  // );

 
  // console.log("loginSuccessStatus from app layout", loginSuccessStatus)
  
  useEffect(() => {
    // console.log("I am from mainLayput", loginSuccess)
    setLoginSuccess(loginSuccessStatus)
      if (loginSuccess && loginSuccess === 1) {
        toast.success("Login Successful");
      }
  
      return ()=>{
        
      }
    }, [loginSuccessStatus, loginSuccess]);

  
 

  return (
    <BrowserRouter>
        <ToastContainer />
        <Routes>
          {/* <Route path="/" element={<LoginPage />}></Route> */}
          <Route path="/" element={<MainLayout />}>
            {routes}
          </Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
