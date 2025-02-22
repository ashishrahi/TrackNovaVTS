import React, { useState, useEffect } from "react";
import BgImg1 from "./images/vtsbg.webp";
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
import api from "../utils/Url";
import logo from "../assets/images/qq.png";
import useLocalStorage from "use-local-storage";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const Login_Page1 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [tokenKey, setTokenKey] = useLocalStorage("name", "");

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username Required*"),
      password: Yup.string().required("Password Required*"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response = await api.post("Auth/login", values);
        if (response.data?.status === 1) {
          if (values.rememberMe) {
            localStorage.setItem("rememberedUsername", values.username);
          } else {
            localStorage.removeItem("rememberedUsername");
          }

          localStorage.setItem(
            "userdata",
            JSON.stringify(response?.data?.data?.data?.permissions)
          );
          localStorage.setItem(
            "userName",
            JSON.stringify(response?.data?.data?.responseData?.userName)
          );
          sessionStorage.setItem(
            "token",
            JSON.stringify(response.data?.data?.token)
          );

          navigate(`/home`);
          toast.success(response?.data?.message);
          formik.resetForm();
        } else {
          toast.error(response.data.mesg || "Login Failed");
        }
      } catch (error) {
        toast.error("Login Failed");
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    const rememberedUsername = localStorage.getItem("rememberedUsername");
    if (rememberedUsername) {
      formik.setFieldValue("username", rememberedUsername);
      formik.setFieldValue("rememberMe", true);
    }
  }, [formik]);

  return (
    <Grid
      container
      sx={{
        justifyContent: "center",
        backgroundImage:`linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${BgImg1})`,
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Box
        sx={{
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
          alt="Logo"
          style={{ width: "80px", height: "80px", marginBottom: "1rem" }}
        />
        <Typography
          variant="h5"
          sx={{ color: "#000", fontWeight: "bold", marginBottom: "1rem" }}
        >
          Vehicle Tracking System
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
