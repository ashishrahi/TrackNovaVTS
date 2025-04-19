import React, { useState } from "react";

import {
  Grid,
  TextField,
  Button,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url";
import logo from "../assets/images/qq.png";
import BgImg1 from "./images/vtsbg.webp";
import ReCAPTCHA from "react-google-recaptcha";  // Import ReCAPTCHA

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);  // State to store CAPTCHA response
  const navigate = useNavigate();




  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
  });

  const formik = useFormik({
    initialValues: {
      username: "",
    },
    validationSchema,
    onSubmit: async (values, { setErrors, resetForm }) => {
      if (!captchaValue) {
        toast.error("Please complete the CAPTCHA.");
        return;
      }

      setLoading(true);
      try {
        const response = await api.post("/v2/auth/forgot-password", {
          ...values,
          captchaResponse: captchaValue,  // Include CAPTCHA response in the request
        });

        if (response.data?.status === 1) {
          toast.success(response.data?.message || "Reset link sent to your email.");
          resetForm();
          navigate('/login')
        } else {
          toast.error(response.data?.ErrorMessage || "Reset failed.");
          setErrors({ username: response.data?.ErrorMessage || "Invalid username" });
        }
      } catch (error: any) {
        setErrors({ username: error?.response?.data?.ErrorMessage || "Something went wrong" });
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCaptchaChange = (value: string | null) => {
    setCaptchaValue(value);  // Update CAPTCHA response when it's solved
  };

  return (
    <Grid
      container
      sx={{
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${BgImg1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Box
        sx={{
          borderRadius: "1.5rem",
          padding: "2rem",
          width: "100%",
          maxWidth: "400px",
          backgroundColor: "#ffffff",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{ width: "80px", height: "80px", marginBottom: "1rem", justifyContent: 'center' }}
        />
        <Typography
          variant="h5"
          sx={{ color: "#000", marginBottom: "1rem" }}
        >
          Forgot Password
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <TextField
            id="username"
            name="username"
            type="text"
            variant="outlined"
            placeholder="Enter your username"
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
            error={formik.touched.username && Boolean(formik.errors.username)}
            helperText={formik.touched.username && formik.errors.username}
          />

          {/* Add Google reCAPTCHA widget */}
          <ReCAPTCHA
            sitekey="6Lfooh0rAAAAALlE37NmDvpRTqOwlvBseKKxQEkA" // Your reCAPTCHA site key
            onChange={handleCaptchaChange}  // Handle the response
            style={{
              display: 'block',
              margin: '0 auto',
              marginTop: '20px',
              width: '100%',
              maxWidth: '400px',
              marginBottom: "20px"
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
                padding: "0.8rem",
                marginBottom: "1rem",
                "&:hover": {
                  backgroundColor: "#002766",
                },
              }}
            >
              Send Reset Link
            </Button>
          )}
        </form>

        <Button
          variant="text"
          fullWidth
          onClick={() => navigate("/login")}
          sx={{ textTransform: "none", color: "#003380" }}
        >
          Back to Login
        </Button>
      </Box>
    </Grid>
  );
};

export default ForgotPassword;
