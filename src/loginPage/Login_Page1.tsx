import React, { useState } from "react";
import {
  Grid,
  // TextField,
  // Button,
  // Typography,
  Box,
  CircularProgress,
  InputAdornment,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url"; // Make sure this is your API utility file
import logo from "../assets/images/qq.png";
// import api2 from "../utils/Url2";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useLocalStorage from "use-local-storage";
import "./login_page.css";
// import VtsLoginImg from "./images/vtsLoginImg.jpg";
// import VtsLoginImage from "./images/vtsLoginImage.png";
// import BgImg from "./images/Mantle.jpg";
// import LoginImg from "./images/newLoginimg.png";
import BgImg1 from "./images/bgVTS1.png"
import "./index.css"
import { Visibility, VisibilityOff } from "@mui/icons-material";

import { useDispatch } from "react-redux";
import { addAuthData } from "../redux/features/authSlice";

const Login_Page1 = () => {
  // const [isSignUpMode, setIsSignUpMode] = useState<boolean>(false);
  // const [userID, setUserID] = useState("");
  // const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  // const timer = React.useRef<ReturnType<typeof setTimeout>>();

  // getting data from AuthSlice

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const buttonSx = {
    ...(success && {
      bgcolor: " green[500]",
      "&:hover": {
        bgcolor: "green[700]",
      },
    }),
  };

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
        console.log("login response: ", response)
        if (response.data?.isSuccess) {
          console.log("response", response.data);

          localStorage.setItem("userdata", JSON.stringify(response?.data?.data?.data?.permissions));
          localStorage.setItem(
            "userName",
            JSON.stringify(response?.data?.data?.responseData?.userName)
          );
          sessionStorage.setItem(
            "token",
            JSON.stringify(response.data?.data?.token)
          );
          // Saurabh's
          localStorage.setItem(
            "userDataa",
            JSON.stringify({
              permissions: response.data?.data?.permissions,
              userName: response.data?.data?.responseData?.userName,
              loginSuccess: true
            })
          );
          dispatch(addAuthData(response?.data));

          navigate(`/home`);
          // toast.success(response?.data?.message);
          formik.resetForm();

          // timer.current = setTimeout(() => {
          //   setSuccess(true);
          //   setLoading(false);
          // }, 1000);
        } else {
          toast.error("response.data.mesg");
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
      email: "",
      password: "",
      rememberMe: true,
      username: "",
      id: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setErrors }) => { // ✅ Correct parameter destructuring
      try {
        console.log("values", values);
        const data = await fetch("http://localhost:5000/api/Auth/login", {
          method: "POST",  // Set method to POST
          headers: {
            "Content-Type": "application/json", // Tell server we're sending JSON data
            "Accept": "application/json"  // (Optional) Tell server we expect JSON response
          },
          body: JSON.stringify(values) // Convert object to JSON
        });
        const response = await data.json()
        console.log("inside formik on submit", response);
        // console.log(response);
        return response;
      } catch (error) {
        console.log("error inside formik", error);
        setErrors("Failed")
        // if (error.response && error.response.data) {
        //   setErrors(error.response.data); // ✅ Correctly setting form errors
        // } else {
        //   setErrors({ username: "Login failed. Try again." }); // ✅ Example of handling error
        // }
      }
    },
  });
  

  return (
    <Grid container sx={{ justifyContent: "center", height: "100vh", backgroundImage: `url(${BgImg1})`, backgroundSize: "cover", alignContent: "center" }}>
      <Box sx={{ borderRadius: "3rem", border: "4px solid #fff", padding: 2, margin: "0", width: "30rem", height: "32rem", alignContent: "center", textAlign: 'center', boxShadow: 24, backgroundColor: "#000", opacity: "80%" }}>
        {/* Login / SignUp Form */}
        <form onSubmit={formik.handleSubmit}>
          <img
            src={logo}
            alt="Logo"
            style={{ width: '30%', height: '30%', borderRadius: "5rem" }}
          />
          <h3 className="loginh3" style={{ color: "#fff", fontSize: "1.6rem" }}>Vehicle Tracking System</h3>
          <i className="title" style={{ color: "#fff", marginBottom: ".5rem", fontSize: ".8rem", fontWeight: "bold" }}>"Engage & Analyze: Your Tracking Made Simple!"</i>

          <TextField
            id="username"
            name="username"
            type="text"
            variant="outlined"
            placeholder="Username"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            fullWidth
            sx={{
              width: "80%",
              margin: ".6rem",
              "& .MuiOutlinedInput-root": {
                borderRadius: "3rem",
                backgroundColor: "#fff", // Ensure contrast for visibility
                "& fieldset": {
                  borderColor: "#fff", // Border color
                },
                "&:hover fieldset": {
                  borderColor: "#ccc", // Border color on hover
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2", // Focus color
                },
              },
              input: {
                color: "#000", // Text color for visibility
                padding: ".7rem",
              },
            }}
          />
          {formik.touched.username && formik.errors.username && (
            <Box sx={{ color: "red", marginTop: "-10px", marginBottom: "-20px" }}>Username is required*</Box>
          )}
          <br />
          <TextField
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            fullWidth
            sx={{
              width: "80%",
              margin: ".6rem",
              "& .MuiOutlinedInput-root": {
                borderRadius: "3rem",
                backgroundColor: "#fff",
                "& fieldset": {
                  borderColor: "#fff",
                },
                "&:hover fieldset": {
                  borderColor: "#ccc",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2",
                },
              },
              input: {
                color: "#000",
                padding: ".7rem",
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          {formik.touched.password && formik.errors.password && (
            <div style={{ color: "#e7d215", marginTop: "-10px", marginBottom: "-20px" }}>Password is required</div>
          )}
          <br />
          {loading ? (
            <CircularProgress size={24} style={{ color: "green" }} />
          ) : (
            <Button
              id="submit"
              // id="submit"
              type="submit" // ✅ This mak
              variant="contained"
              onClick={handleButtonClick}
              fullWidth={false}
              sx={{
                borderRadius: "3rem",
                backgroundColor: "#003380",
                color: "#fff",
                fontWeight: "bold",
                width: "50%",
                margin: ".6rem",
                padding: ".7rem",
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "#002766", // Darker shade on hover
                },
              }}
            >
              Login
            </Button>
          )}
        </form>
      </Box>
    </Grid >
  );
};

export default Login_Page1;
