import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Grid,
  Divider,
  MenuItem,
  TextField,
  Typography,
  TextareaAutosize,
  Table,
  Modal,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useEffect, useState } from "react";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import HOST_URL from "../../utils/Url";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../ToastApp";
import CustomLabel from "../../CustomLable";
import api2 from "../../utils/Url";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { getISTDate } from "../../utils/Constant";
import { url } from "inspector";
import api from "../../utils/Url";
import Languages from "../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../TranslateTextField";
import { Password } from "@mui/icons-material";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "180vh",
  height: "85vh",
  bgcolor: "#f5f5f5",
  border: "1px solid #000",
  boxShadow: 24,
  p: 4,
  borderRadius: 10,
};

type Props = {};
const unitOptions = [
  { value: 'Active', label: 'Active' },
  { value: 'Sleep', label: 'Sleep' },

];
const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },

];

const EmployeeAdd = (props: Props) => {
  const { defaultValues } = getISTDate();
  const { i18n, t } = useTranslation();



  const [EmpDesignation, setEmpDesignation] = useState<any>([
    { value: "-1", label: t("text.SelectDesignation") },
  ]);
  const [Department, setDepartment] = useState<any>([
    { value: "-1", label: t("text.SelectDepartment") },
  ]);
  const [StateOption, setStateOption] = useState<any>([
    { value: "-1", label: t("text.SelectState") },
  ]);
  const [Country, setCountry] = useState<any>([
    { value: "-1", label: t("text.SelectCountry") },
  ]);
  const [City, setCity] = useState<any>([{ value: "-1", label: t("text.SelectCity") }]);
  // const [Gender, setGender] = useState<any>([
  //   { value: "-1", label: t("text.SelectGender") },
  // ]);
  // const [Role, setRole] = useState<any>([{ value: "-1", label: t("text.SelectRole") }]);

  useEffect(() => {
    getEmpDesignation();
    getDepartment();
    getState();
    getCountry();
    getDistrict();
    // setCity();
    // getGender();
    //   getRole();
  }, []);

  const getEmpDesignation = () => {
    const collectData = {
      designationId: -1,
    };
    api
      .post(
        `Designation/GetDesignationmaster`,
        collectData
      )
      .then((res) => {
        const arr = res.data.data.map((item: any) => ({
          label: item.designationName,
          value: item.designationId,
        }));
        setEmpDesignation(arr);
      });
  };

  const getDepartment = () => {
    const collectData = {
      departmentId: -1,
      "departmentName": ""
    };
    api
      .post(`Department/GetDepartmentmaster`, collectData)
      .then((res) => {
        const arr = res.data.data.map((item: any) => ({
          label: item.departmentName,
          value: item.departmentId,
        }));
        setDepartment(arr);
      });
  };


  const getState = async () => {
    const collectData = {
      "stateId": -1,
      "countryId": -1
      //"countryId": id
    };

    const response = await api.post(`State/GetStateMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["stateName"],
        value: data[index]["stateId"],
      });
    }
    setStateOption(arr);
  };


  const getCountry = async () => {
    const collectData = {
      countryId: -1,
    };
    const response = await api.post(`Country/GetCountryMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["countryName"],
        value: data[index]["countryId"],
      });
    }
    setCountry(arr);
  };


  const getDistrict = async () => {
    const collectData = {
      cityId: -1,
      stateId: -1,
    };
    const response = await api.post(`M10_District/GetDistrictMaster`, collectData);
    const data = response.data.data;
    const arr = [];
    for (let index = 0; index < data.length; index++) {
      arr.push({
        label: data[index]["cityName"],
        value: data[index]["cityId"],
      });
    }
    setCity(arr);
  };


  const [panOpens, setPanOpen] = React.useState(false);
  const [modalImg, setModalImg] = useState("");
  const [Opens, setOpen] = React.useState(false);
  const [Img, setImg] = useState("");
  const handlePanClose = () => {
    setPanOpen(false);
  };
  const modalOpenHandle = (event: any) => {
    setPanOpen(true);
    if (event === "imageFile") {
      setModalImg(formik.values.imageFile);
    }
  };

  const handlePanClose1 = () => {
    setOpen(false);
  };
  const modalOpenHandle1 = (event: any) => {
    setOpen(true);
    if (event === "signatureFile") {
      setImg(formik.values.signatureFile);
    }
  };

  const ConvertBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const base64ToByteArray = (base64: string): Uint8Array => {
    // Remove the data URL scheme if it exists
    const base64String = base64.split(",")[1];

    // Decode the Base64 string
    const binaryString = window.atob(base64String);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);

    // Convert binary string to Uint8Array
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    return bytes;
  };

  const uint8ArrayToBase64 = (uint8Array: Uint8Array): string => {
    let binary = "";
    const len = uint8Array.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(uint8Array[i]);
    }
    return window.btoa(binary);
  };

  const otherDocChangeHandler = async (event: any, params: string) => {
    console.log("Image file change detected");

    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const fileNameParts = file.name.split(".");
      const fileExtension =
        fileNameParts[fileNameParts.length - 1].toLowerCase();

      if (!fileExtension.match(/(jpg|jpeg|bmp|gif|png)$/)) {
        alert(
          "Only image files (.jpg, .jpeg, .bmp, .gif, .png) are allowed to be uploaded."
        );
        event.target.value = null;
        return;
      }

      try {
        const base64Data = (await ConvertBase64(file)) as string;
        // console.log("Base64 image data:", base64Data);

        // Convert Base64 to Uint8Array
        const byteArray = base64ToByteArray(base64Data);
        // console.log("🚀 ~ otherDocChangeHandler ~ byteArray:", byteArray);

        // Convert Uint8Array to base64 string
        const base64String = uint8ArrayToBase64(byteArray);
        console.log("🚀 ~ otherDocChangeHandler ~ base64String:", base64String);

        // Set value in Formik
        formik.setFieldValue(params, base64String);

        let outputCheck =
          "data:image/png;base64," + formik.values.imageFile;
        console.log(outputCheck);
      } catch (error) {
        console.error("Error converting image file to Base64:", error);
      }
    }
  };

  let navigate = useNavigate();

  console.log("values is: ",Object.values(t("text.subscription.plan")))

  const [toaster, setToaster] = useState(false);

  const [option, setOption] = useState([
    {
      value: "-1",
      label: t("text.SelectGender"),
    },
  ]);

  const planValues = ["Basic", "Pro", "Enterprises"];

  const validationSchema = Yup.object({

    companyName: Yup.string().required(t("text.companyNameRequired")).min(3),

    admin: Yup.object().shape({
      name: Yup.string().required(t("text.admin.adminNameRequired")),
      email: Yup.string().email().required(t("text.admin.emailRequired")), // ✅ Properly nested validation
      phone: Yup.string().min(10).max(10).required(t("text.admin.phoneRequired")),
      password: Yup.string().min(6).max(12).required(t("text.admin.passwordRequired")),
    }),

    subscription: Yup.object({
      plan: Yup.mixed()
        .oneOf(planValues, "Invalid subscription plan")
        .required("Subscription plan is required"),
      
      fromDate: Yup.date().required("From date is required"),
      toDate: Yup.date()
        .required("To date is required")
        .min(Yup.ref("fromDate"), "To date must be after From date"),
  
      status: Yup.string()
        .oneOf(["Active", "Suspended", "Expired"], "Invalid status")
        .required("Status is required"),
    }),

    empPincode: Yup.string().test(
      "required",
      t("text.PincodeRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),

    empAddharNo: Yup.string()
      .required(t("text.AdharNoRequired"))
      .test("len", ("Aadhaar number must be exactly 12 digits"), (val: any) =>
        val ? val.replace(/\D/g, "").length === 12 : true
      ),

    email: Yup.string().required(t("text.reqEmail")).test(
      "is-valid-email",
      "Invalid email format",
      function (value: any) {
        const trimmedValue = value.trim();
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue);
      }
    ),

    // Company Details
    // industryType: Yup.string().required(t("text.industryType")),
    // fleetSize: Yup.string().required(t("text.fleetSize"))
  });


  const formik = useFormik({
    initialValues: {

      sortOrder: 0,
      checked: true,
      userId: localStorage.getItem("useR_ID"),

      "companyName": "",
      "industryType": "",
      "fleetSize": 0, // default value is zero
      "admin": {
        name: null,
        email: null,
        phone: null,
        password: null
      },
      subscription: {
        plan: null,
      },
      "registerModel": {
        "id": "",
        "username": "",
        "email": "user@example.com",
        "password": "1234",
        "role": ""
      },
      "userPermission": [
      ],

    },
    validationSchema: validationSchema,

    onSubmit: async (values) => {
      // console.log("Before submission formik values", values);

      // const filteredValues = Object.fromEntries(
      //   Object.entries(values).filter(([_, value]) => value !== "")
      // );

      // console.log("Before submission formik values", filteredValues);

      // Handle form submission
      try {
        const response = await api.post(
          `Employee/AddUpdateEmployee`, values
          // filteredValues
        );
        if (response.data.status === 1) {
          setToaster(false);
          toast.success(response.data.message);
          navigate("/employeeinfo/employee");
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        setToaster(true);
        console.error("Error:", error);
        toast.error("An error occurred. Please try again.");
      }
    },
  });

  const requiredFields = [
    "companyName",
    
  ];

  const back = useNavigate();

  return (

    <div className="wrapper"
      style={{
        padding: "-5px 5px",
        backgroundColor: "#ffffff",
        borderRadius: "5px",
        border: ".5px solid #FF7722",
        marginTop: "7vh",
      }}
    >
      <CardContent>

        {/* Company Name */}
        <Typography
          variant="h5"
          textAlign="center"
          style={{ fontSize: "18px", fontWeight: 500 }}
        >
          {t("text.createCompanyRegistration")}
        </Typography>

        {/* Back button */}
        <Grid item sm={4} xs={12}>
          <Typography style={{ marginTop: "-75px" }}>
            <Button
              onClick={() => back(-1)}
              variant="contained"
              style={{
                marginBottom: 15,
                marginTop: "45px",
                backgroundColor: "blue",
                width: 20,
              }}
            >
              <ArrowBackSharpIcon />
            </Button>
          </Typography>
        </Grid>

        <Divider />

        <br />

        {/* Form Start here */}
        <form onSubmit={formik.handleSubmit}>
          {/* {toaster === false ? "" : <ToastApp />} */}

          <Grid item xs={12} container spacing={2} >


            {/* Company Name */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="companyName"
                name="companyName"
                label={
                  <span>
                    {t("text.companyName")}{" "}
                    {requiredFields.includes("companyName") && (
                      <span style={{ color: formik.values.empName ? "green" : "red" }}>*</span>
                    )}
                  </span>
                }
                value={formik.values.companyName}
                placeholder={t("text.companyName")}
                size="small"
                fullWidth
                error={Boolean(formik.touched.companyName && formik.errors.companyName)} // ✅ MUI built-in error handling
                helperText={formik.touched.companyName && formik.errors.companyName} // ✅ Shows error message inline
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{
                  backgroundColor: "white",
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error fieldset": {
                      borderColor: "red", // ✅ Error border color
                    },
                  },
                }}
              />
            </Grid>

            {/* industry Type */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="industryType"
                name="industryType"
                label={t("text.industryType")}
                value={formik.values.industryType}
                placeholder={t("text.industryType")}
                size="small"
                fullWidth
                // error={Boolean(formik.touched.industryType && formik.errors.industryType)} // ✅ MUI built-in error handling
                // helperText={formik.touched.industryType && formik.errors.industryType} // ✅ Shows error message inline
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{
                  backgroundColor: "white",
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error fieldset": {
                      borderColor: "red", // ✅ Error border color
                    },
                  },
                }}
              />
            </Grid>

            {/* Fleet Size */}
            <Grid item lg={4} xs={12}>
              <TextField
                type="number"
                InputProps={{ inputProps: { min: 0 } }}
                id="fleetSize"
                name="fleetSize"
                label={t("text.fleetSize")}
                value={formik.values.fleetSize}
                placeholder={t("text.fleetSize")}
                size="small"
                fullWidth
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                sx={{
                  backgroundColor: "white",
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error fieldset": {
                      borderColor: "red", // ✅ Error border color
                    },
                  },
                }}
              />
            </Grid>

            {/* Mobile No. */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="empMobileNo"
                name="empMobileNo"
                inputProps={{ maxLength: 10 }}
                label={
                  <span>
                    {t("text.EnterMobileNo")} {" "}
                    {requiredFields.includes("empMobileNo") && (
                      <span
                        style={{
                          color: formik.values.empMobileNo ? "green" : "red",
                        }}
                      >
                        *
                      </span>
                    )}
                  </span>
                }
                value={formik.values.empMobileNo}
                placeholder={t("text.EnterMobileNo")}
                size="small"
                fullWidth
                style={{
                  backgroundColor: "white",
                  borderColor:
                    formik.touched.empMobileNo && formik.errors.empMobileNo
                      ? "red"
                      : "initial",
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.empMobileNo && formik.errors.empMobileNo ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.empMobileNo}
                </div>
              ) : null}
            </Grid>


            {/* Email */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="email"
                name="email"
                label={
                  <span>
                    {t("text.EnterEmail")} {" "}
                    {requiredFields.includes("email") && (
                      <span
                        style={{
                          color: formik.values.email ? "green" : "red",
                        }}
                      >
                        *
                      </span>
                    )}
                  </span>
                }
                value={formik.values.email}
                placeholder={t("text.EnterEmail")}
                inputProps={{}}
                size="small"
                type="email"
                fullWidth
                style={{ backgroundColor: "white" }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.email}
                </div>
              ) : null}
            </Grid>

            {/* Pan Card */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="empPanNumber"
                name="empPanNumber"
                label={
                  <span>
                    {t("text.EnterPanNo")} {" "}
                    {requiredFields.includes("empPanNumber") && (
                      <span
                        style={{
                          color: formik.values.empPanNumber ? "green" : "red",
                        }}
                      >
                        *
                      </span>
                    )}
                  </span>
                }
                value={formik.values.empPanNumber}
                placeholder={t("text.EnterPanNo")}
                size="small"
                fullWidth
                style={{
                  backgroundColor: "white",
                  borderColor:
                    formik.touched.empPanNumber && formik.errors.empPanNumber
                      ? "red"
                      : "initial",
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.empPanNumber && formik.errors.empPanNumber ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.empPanNumber}
                </div>
              ) : null}
            </Grid>

            {/* Aadhar no */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="empAddharNo"
                name="empAddharNo"
                label={
                  <span>
                    {t("text.EnterAdharNumber")} {" "}
                    {requiredFields.includes("empAddharNo") && (
                      <span
                        style={{
                          color: formik.values.empAddharNo ? "green" : "red",
                        }}
                      >
                        *
                      </span>
                    )}
                  </span>
                }
                value={formik.values.empAddharNo}
                placeholder={t("text.EnterAdharNumber")}
                size="small"
                fullWidth
                style={{ backgroundColor: "white" }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                inputProps={{ maxLength: 12 }}
              />
              {formik.touched.empAddharNo && formik.errors.empAddharNo ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.empAddharNo}
                </div>
              ) : null}
            </Grid>


            <Grid item lg={4} xs={12}>
              <TextField
                id="empJoiningDate"
                name="empJoiningDate"
                type="date"
                InputLabelProps={{ shrink: true }}
                label={
                  <span>
                    {t("text.EnterJoiningDate")} {" "}
                    {requiredFields.includes("empJoiningDate") && (
                      <span
                        style={{
                          color: formik.values.empJoiningDate
                            ? "green"
                            : "red",
                        }}
                      >
                        *
                      </span>
                    )}
                  </span>
                }
                value={formik.values.empJoiningDate}
                placeholder={t("text.EnterJoiningDate")}
                size="small"
                fullWidth
                style={{
                  backgroundColor: "white",
                  borderColor:
                    formik.touched.empJoiningDate &&
                      formik.errors.empJoiningDate
                      ? "red"
                      : "initial",
                }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.empJoiningDate &&
                formik.errors.empJoiningDate ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.empJoiningDate}
                </div>
              ) : null}
            </Grid>

            <Grid item lg={4} xs={12}>
              <TextField
                id="empretirementDate"
                name="empretirementDate"
                label={t("text.EnterRetirementDate")}
                value={formik.values.empretirementDate}
                placeholder={t("text.EnterRetirementDate")}
                InputLabelProps={{ shrink: true }}
                size="small"
                type="date"
                fullWidth
                style={{ backgroundColor: "white" }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Grid>

            {/* Gender */}
            <Grid item lg={4} xs={12}>
              <Autocomplete
                disablePortal
                id="combo-box-demo"
                options={genderOptions}
                fullWidth
                size="small"
                // value={
                //   option.find(
                //     (option:any) => option.value === formik.values.gender
                //   ) || null
                // }

                onChange={(event, newValue: any) => {
                  formik.setFieldValue("gender", newValue?.value + "");
                  formik.setFieldTouched("gender", true);
                  formik.setFieldTouched("gender", false);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={
                      <span>
                        {t("text.SelectGender")} {""}
                        {requiredFields.includes("gender") && (
                          <span
                            style={{
                              color: formik.values.gender ? "green" : "red",
                            }}
                          >
                            *
                          </span>
                        )}
                      </span>
                    }
                  />
                )}
              />
              {formik.touched.gender && formik.errors.gender ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.gender}
                </div>
              ) : null}
            </Grid>

            {/* Address */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="empLocalAddress"
                name="empLocalAddress"
                label={t("text.EnterLocalAddress")}
                value={formik.values.empLocalAddress}
                placeholder={t("text.EnterLocalAddress")}
                inputProps={{}}
                size="small"
                type="text"
                fullWidth
                style={{ backgroundColor: "white" }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Grid>

            {/* Pincode */}
            <Grid item lg={4} xs={12}>
              <TextField
                id="empPincode"
                name="empPincode"
                label={
                  <span>
                    {t("text.EnterPincode")} {" "}
                    {requiredFields.includes("empPincode") && (
                      <span
                        style={{
                          color: formik.values.empPincode
                            ? "green"
                            : "red",
                        }}
                      >
                        *
                      </span>
                    )}
                  </span>
                }
                value={formik.values.empPincode}
                placeholder={t("text.EnterPincode")}
                inputProps={{ maxLength: 6 }}
                size="small"
                type="text"
                fullWidth
                style={{ backgroundColor: "white" }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.empPincode && formik.errors.empPincode ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.empPincode}
                </div>
              ) : null}
            </Grid>

            {/* Image */}
            {/* <Grid container spacing={1} item>
              <Grid
                xs={12}
                md={4}
                sm={4}
                item
                style={{ marginBottom: "30px", marginTop: "30px" }}
              >
                <TextField
                  type="file"
                  inputProps={{ accept: "image/*" }}
                  InputLabelProps={{ shrink: true }}
                  label={
                    <strong style={{ color: "#000" }}>
                      {t("text.AttachedImage")}
                    </strong>
                  }
                  size="small"
                  fullWidth
                  style={{ backgroundColor: "white" }}
                  onChange={(e) => otherDocChangeHandler(e, "imageFile")}
                />
              </Grid>
              <Grid xs={12} md={4} sm={4} item></Grid>

              <Grid xs={12} md={4} sm={4} item>
                <Grid
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    margin: "10px",
                  }}
                >
                  {formik.values.imageFile == "" ? (
                    <img
                      // src={nopdf}
                      style={{
                        width: 150,
                        height: 100,
                        border: "1px solid grey",
                        borderRadius: 10,
                      }}
                    />
                  ) : (
                    <img

                      src={"data:image/png;base64," + formik.values.imageFile}
                      style={{
                        width: 150,
                        height: 100,
                        border: "1px solid grey",
                        borderRadius: 10,
                        padding: "2px",
                      }}
                    />
                  )}
                  <Typography
                    onClick={() => modalOpenHandle("imageFile")}
                    style={{
                      textDecorationColor: "blue",
                      textDecorationLine: "underline",
                      color: "blue",
                      fontSize: "15px",
                      cursor: "pointer",
                    }}
                  >
                    {t("text.Preview")}
                  </Typography>
                </Grid>
              </Grid>
              <Modal open={panOpens} onClose={handlePanClose}>
                <Box sx={style}>
                  {modalImg == "" ? (
                    <img
                      //  src={nopdf}
                      style={{
                        width: "170vh",
                        height: "75vh",
                      }}
                    />
                  ) : (
                    <img
                      alt="preview image"
                      src={"data:image/png;base64," + modalImg}
                      style={{
                        width: "170vh",
                        height: "75vh",
                        borderRadius: 10,
                      }}
                    />
                  )}
                </Box>
              </Modal>
            </Grid> */}

            {/* Signature */}
            {/* <Grid container spacing={1} item >
              <Grid
                xs={12}
                md={4}
                sm={4}
                item
                style={{ marginBottom: "30px", marginTop: "30px" }}
              >
                <TextField
                  type="file"
                  inputProps={{ accept: "image/*" }}
                  InputLabelProps={{ shrink: true }}
                  label={
                    <strong style={{ color: "#000" }}>
                      {t("text.AttachedSignature")}
                    </strong>
                  }
                  size="small"
                  fullWidth
                  style={{ backgroundColor: "white" }}
                  onChange={(e) => otherDocChangeHandler(e, "signatureFile")}
                />
              </Grid>
              <Grid xs={12} md={4} sm={4} item></Grid>

              <Grid xs={12} md={4} sm={4} item>
                <Grid
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    margin: "10px",
                  }}
                >
                  {formik.values.signatureFile == "" ? (
                    <img
                      //  src={nopdf}
                      style={{
                        width: 150,
                        height: 100,
                        border: "1px solid grey",
                        borderRadius: 10,
                      }}
                    />
                  ) : (
                    <img
                      src={"data:image/png;base64," + formik.values.signatureFile}
                      style={{
                        width: 150,
                        height: 100,
                        border: "1px solid grey",
                        borderRadius: 10,
                        padding: "2px",
                      }}
                    />
                  )}
                  <Typography
                    onClick={() => modalOpenHandle1("signatureFile")}
                    style={{
                      textDecorationColor: "blue",
                      textDecorationLine: "underline",
                      color: "blue",
                      fontSize: "15px",
                      cursor: "pointer",
                    }}
                  >
                    {t("text.Preview")}
                  </Typography>
                </Grid>
              </Grid>


              <Modal open={Opens} onClose={handlePanClose1}>
                <Box sx={style}>
                  {Img == "" ? (
                    <img
                      //  src={nopdf}
                      style={{
                        width: "170vh",
                        height: "75vh",
                      }}
                    />
                  ) : (
                    <img
                      alt="preview image"
                      src={"data:image/png;base64," + Img}
                      style={{
                        width: "170vh",
                        height: "75vh",
                        borderRadius: 10,
                      }}
                    />
                  )}
                </Box>
              </Modal>
            </Grid> */}


            <div className="w-full flex flex-col gap-4  ml-4 mt-4 ">

              {/* Company Details */}
              <Grid item>
                <Accordion sx={{ boxShadow: "none", border: "1px solid #ddd" }}
                //  expanded={expanded === "panel3"} onChange={handleChange("panel3")}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="h6">{t("text.admin.heading")}</Typography>
                  </AccordionSummary>

                  <AccordionDetails>
                    <Grid container spacing={2}>

                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          id="admin.name"
                          name="admin.name"
                          label={t("text.admin.name")}
                          size="small"
                          required={true}
                          value={formik.values.admin.name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={Boolean(formik.touched.admin?.name) && Boolean(formik.errors.admin?.name)}
                          helperText={formik.touched.admin?.name && formik.errors.admin?.name} />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <TextField

                          size="small" fullWidth
                          id="admin.email"
                          name="admin.email"
                          label={t("text.admin.email")}
                          required={true}
                          value={formik.values.admin.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
                          error={formik.touched.admin?.email && Boolean(formik.errors.admin?.email)}
                          helperText={formik.touched.admin?.email && formik.errors.admin?.email} />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <TextField

                          size="small" fullWidth
                          id="admin.phone"
                          name="admin.phone"
                          label={t("text.admin.phone")}
                          required={true}
                          value={formik.values.admin.phone} 
                          onChange={formik.handleChange} onBlur={formik.handleBlur}
                          error={formik.touched.admin?.phone && Boolean(formik.errors.admin?.phone)}
                          helperText={formik.touched.admin?.phone && formik.errors.admin?.phone} />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField

                          size="small" fullWidth
                          id="admin.password"
                          name="admin.password"
                          label={t("text.admin.password")}
                          required={true}
                          value={formik.values.admin.password} 
                          onChange={formik.handleChange} onBlur={formik.handleBlur}
                          error={formik.touched.admin?.password && Boolean(formik.errors.admin?.password)}
                          helperText={formik.touched.admin?.password && formik.errors.admin?.password} />
                      </Grid>

                      

                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>


              {/* Subscription Details */}
              <Grid item sx={{ backgroundColor: "red", flex: 2 }}>

                <Accordion sx={{ boxShadow: "none", border: "1px solid #ddd" }}
                //  expanded={expanded === "panel3"} onChange={handleChange("panel3")}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="h6">Subscription Details</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>

                      {/* Plan */}
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          fullWidth
                          id="subscription.plan"
                          size="small"
                          // name="subscription.plan"
                          options={planValues}
                          onChange={(event, newValue) => formik.setFieldValue("subscription.plan", newValue)}
                          onBlur={formik.handleBlur}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label={t("text.subscription.plan")}
                              required 
                              error={
                                Boolean(formik.touched.subscription?.plan) && Boolean(formik.errors.subscription?.plan)
                              }
                              helperText={formik.touched.subscription?.plan && formik.errors.subscription?.plan}
                            />
                          )}
                        />
                      </Grid>

                      {/* Plan start date */}
                      <Grid item xs={12} sm={6}>
                        <TextField 
                        fullWidth 
                        id="subscription.fromDate" name="subscription.fromDate" label={t("text.subscription.fromDate")} type="date"
                          InputLabelProps={{ shrink: true }}
                          value={formik.values.fromDate} onChange={formik.handleChange} onBlur={formik.handleBlur}
                          error={formik.touched.fromDate && Boolean(formik.errors.fromDate)}
                          helperText={formik.touched.fromDate && formik.errors.fromDate} />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth id="toDate" name="toDate" label="From Date" type="date"
                          InputLabelProps={{ shrink: true }}
                          value={formik.values.toDate} onChange={formik.handleChange} onBlur={formik.handleBlur}
                          error={formik.touched.toDate && Boolean(formik.errors.toDate)}
                          helperText={formik.touched.toDate && formik.errors.toDate} />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>

              </Grid>
            </div>
            {/* Submit Button */}
            <Grid item lg={6} sm={6} xs={12}>
              <Grid>
                <Button
                  type="submit"
                  fullWidth
                  style={{
                    backgroundColor: "#059669",
                    color: "white",
                    marginTop: "10px",
                  }}
                >
                  {t("text.save")}
                </Button>
              </Grid>
            </Grid>

            {/* Reset button */}
            <Grid item lg={6} sm={6} xs={12}>
              <Button
                type="reset"
                fullWidth
                style={{
                  backgroundColor: "#F43F5E",
                  color: "white",
                  marginTop: "10px",
                }}
                onClick={(e) => formik.resetForm()}
              >
                {t("text.reset")}
              </Button>
            </Grid>

          </Grid>
        </form>
      </CardContent>
    </div>

  );
};

export default EmployeeAdd;
