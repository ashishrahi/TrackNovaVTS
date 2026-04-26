import React, { useState } from 'react';
import { Grid, TextField, Button, Typography, Box, CircularProgress } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from "../utils/Url"; // Make sure this is your API utility file
import logo from '../assets/images/tracknova.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import useLocalStorage from 'use-local-storage';
import { BRAND } from "../config/brand";

const LoginPage1 = () => {
   const [isSignUpMode, setIsSignUpMode] = useState<boolean>(false);
   const [userID, setUserID] = useState("");
   const [password, setPassword] = useState("");

   const [loading, setLoading] = React.useState(false);
   const [success, setSuccess] = React.useState(false);
   const timer = React.useRef<ReturnType<typeof setTimeout>>();

   const buttonSx = {
      ...(success && {
         bgcolor:' green[500]',
         "&:hover": {
            bgcolor:'green[700]',
         },
      }),
   };

   const handleSignUpClick = () => {
      setIsSignUpMode(true);
   };

   const handleSignInClick = () => {
      setIsSignUpMode(false);
   };
   const [tokenKey, setTokenKey] = useLocalStorage("name", "");
   let navigate = useNavigate();

   const handleButtonClick = async () => {
      if (!loading) {
         setSuccess(false);
         setLoading(true);
         try {
            const response = await formik.submitForm();
            console.log("response is", response)
            if (response.isSuccess) {
               if (response.data[0]["userPermission"] == null) {
                  toast.error("User Permission is null");
               } else {
                  // localStorage.setItem("userdata", JSON.stringify(response.data));
                  // localStorage.setItem(
                  //    "useR_ID",
                  //    JSON.stringify(response.data[0]["userdetail"][0]["useR_ID"])
                  // );
                  // sessionStorage.setItem(
                  //    "token",
                  //    JSON.stringify(response.data[0]["token"])
                  // );
                  navigate("/home");
                  toast.success(response.data.mesg);
                  formik.resetForm();
               }
               timer.current = setTimeout(() => {
                  setSuccess(true);
                  setLoading(false);
               }, 1000);
            } else {
               toast.error(response.data.mesg);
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
      useR_ID: Yup.string().required("Username Required"),
      password: Yup.string().required("Password Required"),
   });

   // Formik hook for form management
   const formik = useFormik({
      initialValues: {
         useR_ID: "",
         password: "",
         collageID: "1",
         packageID: "1",
      },
      validationSchema: validationSchema,
      onSubmit: async (values) => {
         const response = await api.post(
            `Auth/USERLOGIN`,
            values
         );
         return response.data;
      },
   });

   return (
      <Grid container sx={{ height: '100vh' }}>
         <Grid item xs={12} md={6} sx={{ backgroundImage: 'url(https://media.istockphoto.com/id/641790590/vector/location-map-application-and-self-driving-urban-car.jpg?s=612x612&w=0&k=20&c=qSalWKg_EFMi1bx9Jn8ZDNww2OvuJCE6sZiEYEfAXM0=)', backgroundSize: 'cover' }}>

         </Grid>
         <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
            <Box sx={{ width: '100%', maxWidth: 450, padding: "2.5rem" ,margin:"1rem", border:"2px solid #00c4fa", borderRadius:"3rem"}}>
               {/* Logo Image */}
               <Box sx={{ textAlign: 'center', marginBottom: 2 }}>
                  <img
                     src={logo}
                     alt="TrackNova Logo"
                     style={{ width: '180px', height: 'auto' }}
                  />


                  <div style={{ margin: '0', padding: '0' }}>
                     <h2 className="loginh3" style={{ margin: '0', padding: '0' }}>{BRAND.name}</h2>
                  </div>
                  <br />
                  <i className="title">"Engage & Analyze: Your Tracking Made Simple!"</i>
                  {/* <h2 className="title">Sign in</h2> */}

               </Box>

               {/* Login / SignUp Form */}
               <form
                  action="#"
                  onSubmit={formik.handleSubmit}
                  className="sign-in-form loginForm"
               >
                     <TextField
                        fullWidth
                        id="useR_ID"
                        name="useR_ID"
                        label="Username"
                        value={formik.values.useR_ID}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.useR_ID && Boolean(formik.errors.useR_ID)}
                        helperText={formik.touched.useR_ID && formik.errors.useR_ID}
                        sx={{ marginBottom: 2}}
                        size='small'
                     />
                     <TextField
                        fullWidth
                        id="password"
                        name="password"
                        label="Password"
                        type="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.password && Boolean(formik.errors.password)}
                        helperText={formik.touched.password && formik.errors.password}
                        sx={{ marginBottom: 2 }}
                        size='small'
                     />

                     <Button
                        variant="contained"
                        color="success"
                        disabled={loading}
                        style={{ width: "100%", margin: "auto" }}
                        onClick={handleButtonClick}
                     >
                        {loading ? (
                           <CircularProgress size={24} style={{ color: "green" }} />
                        ) : (
                           "Sign In"
                        )}
                     </Button>
                  </form>
            </Box>
         </Grid>

      </Grid>

   );

};

export default LoginPage1;