import React, { useState } from "react";

import {
  TextField,
  Button,
  Box,
  CircularProgress,
  Link,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url";
import { getApiErrorMessage } from "../api/errorMessage";
import logo from "../assets/images/tracknova.jpg";
import BgImg1 from "./images/bgVTS.jpg";
import ReCAPTCHA from "react-google-recaptcha";  // Import ReCAPTCHA
import { BRAND } from "../config/brand";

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

        if (response.data?.isSuccess === true) {
          toast.success(response.data?.message || "Reset link sent to your email.");
          resetForm();
          navigate('/login')
        } 
      } catch (error: unknown) {
        toast.error(getApiErrorMessage(error, "Could not send reset link."));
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
          borderRadius: 2,
          p: { xs: 2.5, sm: 3.5 },
          width: "100%",
          maxWidth: 400,
          backgroundColor: "background.paper",
          boxShadow: (t) => t.shadows[4],
          border: "1px solid",
          borderColor: "divider",
          textAlign: "center",
        }}
      >
        <Typography variant="body2" sx={{ mb: 1.5, textAlign: "right" }}>
          <Link component={RouterLink} to="/" color="primary" fontWeight={600} underline="hover">
            ← Back to website
          </Link>
        </Typography>
        <Box display="flex" justifyContent="center" sx={{ mb: 1.5 }}>
          <img src={logo} alt="TrackNova Logo" width={80} height={80} style={{ display: "block" }} />
        </Box>
        <Typography
          variant="h5"
          component="h1"
          sx={{ color: "text.primary", fontWeight: 800, mb: 2, letterSpacing: "-0.02em" }}
        >
          Forgot password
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
            sx={{ mb: 0.5 }}
            error={formik.touched.username && Boolean(formik.errors.username)}
            helperText={formik.touched.username && formik.errors.username}
          />

          {/* Add Google reCAPTCHA widget */}
         {formik.values.username && <ReCAPTCHA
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
}
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 1, mb: 1 }}>
              <CircularProgress size={28} color="primary" />
            </Box>
          ) : (
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ py: 1.25, mb: 1, textTransform: "none", fontWeight: 700 }}
            >
              Send reset link
            </Button>
          )}
        </form>

        <Button
          variant="text"
          fullWidth
          onClick={() => navigate("/login")}
          sx={{ textTransform: "none", color: "primary.main", fontWeight: 600 }}
        >
          Back to log in
        </Button>
      </Box>
    </Grid>
  );
};

export default ForgotPassword;
