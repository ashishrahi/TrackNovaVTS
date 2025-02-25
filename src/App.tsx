import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
import { useAxiosPrivate } from "./utils/Url";
// import LoginPage from "./loginPage/LoginPage";
// import { Provider } from "react-redux";


import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

function App() {

  useAxiosPrivate() // so that axios intercept can do their work

  const [loginSuccess, setLoginSuccess] = useState(false)
  // const navigate = useNavigate();

  const loginSuccessStatus = useSelector((state: any)=> state?.authSlice?.
   authUserData?.isSuccess
  );
  const loginMessage = useSelector((state: any)=> state?.authSlice?.
   authUserData?.message
  );

  // const authSliceData = useSelector((state: any)=> state?.authSlice?.
  //  authUserData?.data
  // );

 
  // console.log("loginSuccessStatus from app layout", loginSuccessStatus)
  
  useEffect(() => {
    // console.log("I am from mainLayput", loginSuccess)
    setLoginSuccess(loginSuccessStatus)
      if (loginSuccess) {
        toast.success(loginMessage);
      }
  
      return ()=>{
        
      }
    }, [loginSuccess]);


 

  return (
    <BrowserRouter>
        <ToastContainer />
        <Routes>
          {/* <Route path="/" element={<LoginPage />}></Route> */}
          <Route path="/" 
          element={<MainLayout/>
            
          }>
            {routes}
          </Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
