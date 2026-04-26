import React, { useState, useEffect } from "react";
import BgImg1 from "../assets/images/login.webp";
import {
  Grid,
  TextField,
  Button,
  Box,
  CircularProgress,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url"; // Assuming this is your Axios instance
import logo from "../assets/images/tracknova.jpg";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { addAuthData } from "../redux/features/authSlice";
import { getApiErrorMessage, getMessageFromApiData } from "../api/errorMessage";
import { BRAND } from "../config/brand";

const Login_Page1 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Validation Schema
  const validationSchema = Yup.object({
    username: Yup.string().required("Username Required"),
    password: Yup.string().required("Password Required"),
  });

  // Formik setup
  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
      rememberMe: true,
    },
    validationSchema,
    onSubmit: async (values, { setErrors, resetForm }) => {
      setLoading(true);
      try {
        const response = await api.post("Auth/login", values);
        // console.log("Login response:", response);

        if (response.data?.data?.isSuccess) {
          // Store data in localStorage and sessionStorage
          // const permissions = JSON.stringify(response.data.data?.permissions);
          // const userName = JSON.stringify(response.data.data?.responseData?.userName);
          // const token = JSON.stringify(response.data.data?.token);

          // localStorage.setItem("userdata", permissions);
          // localStorage.setItem("userName", userName);
          // sessionStorage.setItem("token", token);

          // Combined user data for localStorage
          // localStorage.setItem(
          //   "userDataa",
          //   JSON.stringify({
          //     permissions: response.data.data?.permissions,
          //     userName: response.data.data?.responseData?.userName,
          //     loginSuccess: true,
          //   })
          // );

          // Dispatch to Redux
          localStorage.setItem("loginSuccessStatus", "true");
          localStorage.setItem("isLoggedIn", "true");
          dispatch(addAuthData(response?.data?.data));

          // Handle "Remember Me"
          if (values.rememberMe) {
            localStorage.setItem("rememberedUsername", values.username);
          } else {
            localStorage.removeItem("rememberedUsername");
          }

          // Navigate and reset
          navigate("/home");
          resetForm();
          // toast.success(response.data?.message || "Login Successful");
        } else {
          toast.error(getMessageFromApiData(response.data, "Login Failed"));
          setErrors({ username: getMessageFromApiData(response.data, "Invalid credentials") });
        }
      } catch (error: any) {
        setErrors({ username: getApiErrorMessage(error, "Login failed. Please try again.") });
      } finally {
        setLoading(false);
      }
    },
  });

  // Load remembered username on mount
  useEffect(() => {
    const rememberedUsername = localStorage.getItem("rememberedUsername");
    if (rememberedUsername) {
      formik.setValues({
        ...formik.values,
        username: rememberedUsername,
        rememberMe: true,
      });
    }
  }, []); // Empty dependency array since this only runs on mount

  // Combine button click with form submission
  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    formik.handleSubmit();
  };

  return (
    <Grid
      container
      sx={{
        justifyContent: "center",
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${BgImg1})`,
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Box
        sx={{
          justifyContent:'center',
          borderRadius: "1.5rem",
          padding: "2rem",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
          backgroundColor: "#ffffff",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <img
          src={logo}
          alt="TrackNova Logo"
          style={{ width: "80px", height: "80px", marginBottom: "1rem",marginLeft:'35%' }}
        />
        <Typography
          variant="h5"
          sx={{ color: "#000", fontWeight: "bold", marginBottom: "1rem" }}
        >
          {BRAND.name}
        </Typography>

        <form onSubmit={formik.handleSubmit}>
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
              marginBottom: "0.5rem",
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                backgroundColor: "#fff",
              },
              input: { color: "#000", padding: ".8rem" },
            }}
          />
          {formik.touched.username && formik.errors.username && (
            <Typography
              sx={{
                color: "red",
                fontSize: "0.875rem",
                textAlign: "left",
                marginBottom: "1rem",
              }}
            >
              {formik.errors.username}
            </Typography>
          )}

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
              marginBottom: "0.5rem",
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                backgroundColor: "#fff",
              },
              input: { color: "#000", padding: ".8rem" },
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
            <Typography
              sx={{
                color: "red",
                fontSize: "0.875rem",
                textAlign: "left",
                marginBottom: "1rem",
              }}
            >
              {formik.errors.password}
            </Typography>
          )}

          <FormControlLabel
            control={
              <Checkbox
                name="rememberMe"
                checked={formik.values.rememberMe}
                onChange={formik.handleChange}
                color="primary"
              />
            }
            label={<Typography sx={{ color: "#000" }}>Remember Me</Typography>}
            sx={{
              width: "100%",
              textAlign: "left",
              marginBottom: "1rem",
            }}
          />

          {loading ? (
            <CircularProgress size={24} sx={{ color: "green", marginBottom: "1rem" }} />
          ) : (
            <Button
              type="submit"
              variant="contained"
              onClick={handleButtonClick}
              fullWidth
              sx={{
                borderRadius: "8px",
                backgroundColor: "#003380",
                color: "#fff",
                fontWeight: "bold",
                padding: "0.8rem",
                marginBottom: "1rem",
                "&:hover": {
                  backgroundColor: "#002766",
                },
              }}
            >
              Login
            </Button>
          )}
        </form>
      </Box>
    </Grid>
  );
};

export default Login_Page1;