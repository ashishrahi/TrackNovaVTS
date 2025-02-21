import React, { useState } from "react";
import {
  Grid,
  // TextField,
  // Button,
  // Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url"; // Make sure this is your API utility file
import logo from "../assets/images/qq.png";
// import api2 from "../utils/Url2";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import useLocalStorage from "use-local-storage";
// import loginImg from "./images/login-hero-img.png";
import "./login_page.css";
import VtsLoginImg from "./images/vts-login-img.jpg";
// import BgImg from "./images/background.jpeg";
import "./index.css";




const Login_Page = () => {
  // const [isSignUpMode, setIsSignUpMode] = useState<boolean>(false);
  // const [userID, setUserID] = useState("");
  // const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>();

  const dispatch = useDispatch();

  const navigate = useNavigate();
  // const buttonSx = {
  //   ...(success && {
  //     bgcolor: " green[500]",
  //     "&:hover": {
  //       bgcolor: "green[700]",
  //     },
  //   }),
  // };

  // const handleSignUpClick = () => {
  //   setIsSignUpMode(true);
  // };

  // const handleSignInClick = () => {
  //   setIsSignUpMode(false);
  // };
  // const [tokenKey, setTokenKey] = useLocalStorage("name", "");
  

  const handleButtonClick = async () => {
    if (!loading) {
      setSuccess(false);
      setLoading(true);
      try {
        const response = await formik.submitForm();
        if ( response && response?.data?.status === 1) {
          localStorage.setItem("userdata", JSON.stringify(response.data?.data?.permissions));
          
          localStorage.setItem(
            "userName",
            JSON.stringify(response.data?.data?.responseData?.userName)
          );

          localStorage.setItem(
            "useR_ID",
            // JSON.stringify(response.data[0]["userdetail"][0]["useR_ID"])
            JSON.stringify(response.data.data?.userdetail.id)
          );
          sessionStorage.setItem(
            "token",
            JSON.stringify(response.data?.data?.token)
          );

          // // Saurabh's
          // localStorage.setItem(
          //   "userDataa",
          //   JSON.stringify({
          //     permissions: response.data?.data?.permissions,
          //     userName: response.data?.data?.responseData?.userName,
          //     loginSuccess : true
          //   })
          // );
          // dispatch(addAuthData(response));
          navigate(`/home`);
          toast.success(response?.data?.message);
          formik.resetForm();

          // timer.current = setTimeout(() => {
          //   setSuccess(true);
          //   setLoading(false);
          // }, 1000);
        } else {
          toast.error(response.ErrorMessage);
          setLoading(false);
        }
      } catch (error) {
        toast.error("Login Failed");
        setLoading(false);
      }
    }
  };

  // Validation Schema for Formik (Username and Password are required)
  const validationSchema = Yup.object({
    username: Yup.string().required("Username Required"),
    password: Yup.string().required("Password Required"),
  });

  // Formik hook for form management
  const formik = useFormik({
    initialValues: {
      // email: "",
      password: "",
      rememberMe: true,
      username: "",
      // id: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const response = await api.post("Auth/login", values);
      return response;
    },
  });

  return (
    <div className="login-bg">
      <div className="login-div">
        <Grid
          container
          spacing={0}
          sx={{ textAlign: "center", m: "0px", p: "0px" }}
        >
          <Grid item xs={12} sm={6} md={6}>
            <img className="login-img" src={VtsLoginImg} alt="" />
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            className="img-grid"
            sx={{ alignContent: "center", backgroundColor: "bisque" }}
          >
            <Box sx={{ textAlign: "center", marginBottom: 2 }}>
              <img
                src={logo}
                alt="Logo"
                style={{ width: "7rem", height: "7rem" }}
              />

              <div style={{ margin: "0", padding: "0" }}>
                <h2 className="loginh3" style={{ margin: "0", padding: "0" }}>
                  Vehicle Tracking System
                </h2>
              </div>
              <br />
              <i className="title">
                "Engage & Analyze: Your Tracking Made Simple!"
              </i>
              {/* <h2 className="title">Sign in</h2> */}
            </Box>
            <form onSubmit={formik.handleSubmit}>
              <input
                id="username"
                name="username"
                type="text"
                className="text-input"
                placeholder="username"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <br />
              <input
                id="password"
                name="password"
                type="password"
                className="text-input"
                placeholder="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <br />

              {loading ? (
                <CircularProgress size={24} style={{ color: "green" }} />
              ) : (
              <input
                onClick={handleButtonClick}
                id="submit"
                type="submit"
                value="Login"
                className="text-input"
                style={{
                  width: "50%",
                  backgroundColor: "#844ef2",
                  color: "#fff",
                  cursor:"pointer"
                }}
              />
               )}
            </form>
          </Grid>
        </Grid>
        <div className="corner-design1"></div>
        <div className="corner-design2"></div>
        <div className="corner-design3"></div>
        <div className="corner-design4"></div>
      </div>
    </div>
  );
};

export default Login_Page;
