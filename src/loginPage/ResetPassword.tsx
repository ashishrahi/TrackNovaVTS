import React, { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  Button,
  Box,
  CircularProgress,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url";
import BgImg1 from "./images/vtsbg.webp";
import logo from "../assets/images/qq.png";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [token, setToken] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  

  // Extract token from query string
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const tokenParam = query.get("token");
    if (tokenParam) {
      setToken(tokenParam);
    } else {
      toast.error("Invalid or missing token.");
      navigate("/reset-password");
    }
  }, [location, navigate]);

  const validationSchema = Yup.object({
    newPassword: Yup.string()
      .min(6, "Password should be at least 6 characters")
      .required("New password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword")], "Passwords must match")
      .required("Please confirm your password"),
  });

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values, { setErrors }) => {
      setLoading(true);
      try {
        const response = await api.post("/v2/auth/reset-password", {
          token,
          password: values.newPassword,
        });

        if (response.data?.status === 1) {
          toast.success("Password reset successfully.");
          navigate("/login");
        } else {
          toast.error(response.data?.ErrorMessage || "Reset failed.");
        }
      } catch (error: any) {
        toast.error(error?.response?.data?.ErrorMessage || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    },
  });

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
          textAlign: "center",
        }}
      >
        <img src={logo} alt="Logo" style={{ width: "80px", marginBottom: "1rem" }} />
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Reset Password
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <TextField
            id="newPassword"
            name="newPassword"
            type={showPassword ?"text":"password"}
            label="New Password"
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
            margin="normal"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
            helperText={formik.touched.newPassword && formik.errors.newPassword}
          />

          <TextField
            id="confirmPassword"
            name="confirmPassword"
            type={showPassword ?"text":"password"}

            label="Confirm Password"
            fullWidth
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
            helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
          />

          {loading ? (
            <CircularProgress sx={{ mt: 2 }} />
          ) : (
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                marginTop: "1rem",
                padding: "0.8rem",
                borderRadius: "8px",
                backgroundColor: "#003380",
                // fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#002766",
                },
              }}
            >
              Reset Password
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

export default ResetPassword;
