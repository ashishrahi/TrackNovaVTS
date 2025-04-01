import {
  Autocomplete,
  Button,
  CardContent,
  Grid,
  Divider,
  TextField,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { ReactNode, useEffect, useState } from "react";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import { useLocation, useNavigate, useSearchParams, } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../ToastApp";
import api2 from "../../utils/Url";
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
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useParams } from "react-router-dom";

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
// const unitOptions = [
//   { value: 'Active', label: 'Active' },
//   { value: 'Sleep', label: 'Sleep' },

// ];
// const genderOptions = [
//   { value: 'male', label: 'Male' },
//   { value: 'female', label: 'Female' },

// ];

const CreateCompany = (props: Props) => {
  const { defaultValues } = getISTDate();
  const { i18n, t } = useTranslation();

  const [StateOption, setStateOption] = useState<any>([
    { value: "-1", label: t("text.state") },
  ]);
  const [Country, setCountry] = useState<any>([
    { value: "-1", label: t("text.country") },
  ]);
  const [City, setCity] = useState<any>([{ value: "-1", label: t("text.city") }]);
  // console.log("City:",City)
  // const [Gender, setGender] = useState<any>([
  //   { value: "-1", label: t("text.SelectGender") },
  // ]);
  // const [Role, setRole] = useState<any>([{ value: "-1", label: t("text.SelectRole") }]);
  const location = useLocation();

  const companies = useSelector((state: RootState) => state.companySlice.companies
    .find(company => company._id === location?.state));

  console.log("companis", companies)

  useEffect(() => {
    // getEmpDesignation();
    // getDepartment();
    getState();
    getCountry();
    getDistrict();
    // setCity();
    // getGender();
    //   getRole();
  }, []);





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
    console.log('response:', response)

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



  // console.log("values is: ",Object.values(t("text.subscription.plan")))

  const [toaster, setToaster] = useState(false);

  const [option, setOption] = useState([
    {
      value: "-1",
      label: t("text.SelectGender"),
    },
  ]);

  // Values For Plans
  const planValues = ["Basic", "Pro", "Enterprises"];

  // Status for Subscription
  const statusValues = ["Active", "Suspended", "Expired"]

  // Status for Database Backup
  const statusBackup = ["Active", "Inactive"]

  // Status for Role
  const roleList = ["SuperAdmin", "Admin", "User"]

  // Validation For Schema

  const validationSchema = Yup.object({


    // Company
    companyName: Yup.string().required(t("text.companyNameRequired")).min(3),
    fleetSize: Yup.number().min(1, "Fleet size must be greater than zero").required(t("text.fleetSizeRequired")).min(3),
    companyPhone: Yup.string().required(t("text.phoneNameRequired")).min(10),
    aadhaar: Yup.number()
      .required(t("text.AadhaarRequired"))
      .test("len", ("Aadhaar number must be exactly 12 digits"), (val: any) =>
        val ? val.replace(/\D/g, "").length === 12 : true
      ),
    pan: Yup.string()
      .required(t("text.panRequired")),
    // .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, t("text.invalidPAN")),
    pincode: Yup.string().test(
      "required",
      t("text.pincodeRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
    companyEmail: Yup.string().email().required(t("text.companyEmailRequired")),
    companyAddress: Yup.string().required(t("text.addressRequired")),
    city: Yup.string().required(t("text.cityRequired")),
    state: Yup.string().required(t("text.stateRequired")),
    country: Yup.string().required(t("text.countryRequired")),




    // Admin
    admin: Yup.object().shape({
      name: Yup.string().required(t("text.admin.adminNameRequired")),
      email: Yup.string().email().required(t("text.admin.emailRequired")),
      role: Yup.string().oneOf(["SuperAdmin", "Admin", "User"], "Invalid status").required(t("text.admin.roleRequired")),
      phone: Yup.string().min(10).max(10).required(t("text.admin.phoneRequired")),

    }),

    // Subscription 
    subscription: Yup.object({
      plan: Yup.mixed()
        .oneOf(planValues, "Invalid subscription plan")
        .required("Subscription plan is required"),
      fromDate: Yup.date().required(t("text.subscription.fromDateRequired")),
      toDate: Yup.date()
        .required(t("text.subscription.toDateRequired"))
        .min(Yup.ref("fromDate"), "To date must be after From date"),

      status: Yup.string()
        .oneOf(["Active", "Suspended", "Expired"], "Invalid status")
        .required(t("text.status.name")),
    }),

    // Database
    database: Yup.object({
      dbName: Yup.string().required(t("text.database.dbNameRequired")),
    }),


    // Company Details
    // industryType: Yup.string().required(t("text.industryType")),
    // fleetSize: Yup.string().required(t("text.fleetSize"))
  });


  const formik = useFormik({
    initialValues: {
      // sortOrder: 0,
      // checked: true,
      // userId: localStorage.getItem("useR_ID"),

      "companyName": companies?.companyName,
      "industryType": companies?.industryType,
      "fleetSize": companies?.fleetSize, // default value is zero
      "companyPhone": companies?.companyPhone,
      "companyEmail": companies?.companyEmail,
      "pan": companies?.pan,
      "companyAddress": companies?.companyAddress,
      "pincode": companies?.pincode,
      "city": companies?.city,
      "state": companies?.state,
      "country": companies?.country,
      "aadhaar": companies?.aadhaar,
      "admin": {
        "name": companies?.admin?.name,
        "email": companies?.admin.email,
        "phone": companies?.admin.phone,
        "role": companies?.admin.role,
        // "password": null
      },
      "subscription": {
        "plan": companies?.subscription.plan,
        "fromDate": companies?.subscription.fromDate.split("T")[0],
        "toDate": companies?.subscription.toDate.split("T")[0],
        "status": companies?.subscription.status,
      },
      "database": {
        "dbName": companies?.database.dbName,
        "backupEnabled": companies?.database.backupEnabled
      },
      // "registerModel": {
      //   "id": "",
      //   "username": "",
      //   "email": "user@example.com",
      //   "password": "1234",
      //   "role": ""
      // },
      // "userPermission": [
      // ],

    },
    validationSchema: validationSchema,

    onSubmit: async (values) => {
      // console.log("values:", values)
      try {
        const response = await api.post(
          `Employee/AddUpdakjhgteEmployee`, values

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
    // "companyName",
    "companyName",
    "industryType",
    "fleetSize",
    "phone",
    "companyEmail",
    "pan",
    "adminName",
    "adminEmail",
    "adminPhone",
    "adminPassword",
    "companyAddress",
    "pincode",
    "city",
    "state",
    "country",
    "aadhaar",
    "plan",
    "fromDate",
    "toDate",
    "status",
    "dbName",
    "backupEnabled",
    "adminRole"

  ];

  const back = useNavigate();

  function handleSaveClick(e: any) {
    console.log("I am clicked")
    e.preventDefault();
    formik.handleSubmit();
    console.log("I am after clicked")
  }

  return (
    <div className="wrapper">
      <div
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
            {t("text.viewCompanyRegistration")}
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
          <form >
            {/* {toaster === false ? "" : <ToastApp />} */}

            <Grid item xs={12} container spacing={2} >


              {/* Company Name */}
              <Grid item lg={4} xs={12}>
                <TextField
                  id="companyName"
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  name="companyName"
                  disabled
                  label={
                    <span>
                      {t("text.companyName")}{" "}
                      {requiredFields.includes("companyName") && (
                        <span style={{ color: formik.values.companyName ? "green" : "red" }}>*</span>
                      )}
                    </span>
                  }
                  value={formik.values.companyName}
                  // placeholder={t("text.companyName")}
                  size="small"
                  fullWidth
                  error={Boolean(formik.touched.companyName && formik.errors.companyName)} // ✅ MUI built-in error handling
                  helperText={formik.touched.companyName && formik.errors.companyName} // ✅ Shows error message inline
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                // sx={{
                //   backgroundColor: "white",
                //   "& .MuiOutlinedInput-root": {
                //     "&.Mui-error fieldset": {
                //       borderColor: "red", // ✅ Error border color
                //     },
                //   },
                // }}
                />
              </Grid>

              {/* industry Type */}
              <Grid item lg={4} xs={12}>
                <TextField
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  id="industryType"
                  name="industryType"
                  disabled
                  label={t("text.industryType")}
                  value={formik.values.industryType}
                  // placeholder={t("text.industryType")}
                  size="small"
                  fullWidth
                  // error={Boolean(formik.touched.industryType && formik.errors.industryType)} // ✅ MUI built-in error handling
                  // helperText={formik.touched.industryType && formik.errors.industryType} // ✅ Shows error message inline
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                // sx={{
                //   backgroundColor: "white",
                //   "& .MuiOutlinedInput-root": {
                //     "&.Mui-error fieldset": {
                //       borderColor: "red", // ✅ Error border color
                //     },
                //   },
                // }}
                />
              </Grid>

              {/* Fleet Size */}
              <Grid item lg={4} xs={12}>
                <TextField
                  type="number"
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  InputProps={{ inputProps: { min: 0 } }}
                  id="fleetSize"
                  name="fleetSize"
                  label={
                    <span>
                      {t("text.fleetSize")}{" "}
                      {requiredFields.includes("fleetSize") && (
                        <span style={{ color: formik.values.companyName ? "green" : "red" }}>*</span>
                      )}
                    </span>
                  }
                  value={formik.values.fleetSize}
                  // placeholder={t("text.fleetSize")}
                  size="small"
                  fullWidth
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                // sx={{
                //   backgroundColor: "white",
                //   "& .MuiOutlinedInput-root": {
                //     "&.Mui-error fieldset": {
                //       borderColor: "red", // ✅ Error border color
                //     },
                //   },
                // }}
                />
              </Grid>

              {/* phone No. */}
              <Grid item lg={4} xs={12}>
                <TextField
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  id="companyPhone"
                  name="companyPhone"
                  inputProps={{ maxLength: 10 }}
                  value={formik.values.companyPhone}
                  // placeholder={t("text.phone")}
                  size="small"
                  fullWidth
                  label={
                    <span>
                      {t("text.phone")}{" "}
                      {requiredFields.includes("phone") && (
                        <span style={{ color: formik.values.companyPhone ? "green" : "red" }}>*</span>
                      )}
                    </span>
                  }
                  style={{
                    backgroundColor: "white",
                    borderColor:
                      formik.touched.companyPhone && formik.errors.companyPhone
                        ? "red"
                        : "initial",
                  }}
                  error={Boolean(formik.touched.companyPhone && formik.errors.companyPhone)}
                  helperText={formik.touched.companyPhone && formik.errors.companyPhone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {/* {formik.touched.phone && formik.errors.phone ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.phone}
                </div>
              ) : null} */}
              </Grid>


              {/* Email */}
              <Grid item lg={4} xs={12}>
                <TextField
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  id="companyEmail"
                  name="companyEmail"
                  label={
                    <span>
                      {t("text.companyEmail")} {" "}
                      {requiredFields.includes("companyEmail") && (
                        <span
                          style={{
                            color: formik.values.companyEmail ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.companyEmail}
                  // placeholder={t("text.email")}
                  inputProps={{}}
                  size="small"
                  type="email"
                  fullWidth
                  style={{ backgroundColor: "white" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={Boolean(formik.touched.companyEmail && formik.errors.companyEmail)}
                  helperText={formik.touched.companyEmail && formik.errors.companyEmail}
                />

              </Grid>

              {/* Pan Card */}
              <Grid item lg={4} xs={12}>
                <TextField
                  id="pan"
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  disabled
                  name="pan"
                  label={
                    <span>
                      {t("text.pan")} {" "}
                      {requiredFields.includes("pan") && (
                        <span
                          style={{
                            color: formik.values.pan ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.pan?.toUpperCase()}
                  // placeholder={t("text.pan")}
                  size="small"
                  fullWidth
                  style={{
                    backgroundColor: "white",
                    borderColor:
                      formik.touched.pan && formik.errors.pan
                        ? "red"
                        : "initial",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={Boolean(formik.touched.pan && formik.errors.pan)}
                  helperText={formik.touched.pan && formik.errors.pan}

                />
                {/* {formik.touched.pan && formik.errors.pan ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.pan}
                </div>
              ) : null} */}
              </Grid>

              {/* Aadhar no */}

              <Grid item lg={4} xs={12}>
                <TextField
                  id="aadhaar"
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  disabled
                  type="number"
                  name="aadhaar"
                  label={
                    <span>
                      {t("text.Aadhaar")} {" "}
                      {requiredFields.includes("aadhaar") && (
                        <span
                          style={{
                            color: formik.values.aadhaar ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.aadhaar}
                  // placeholder={t("text.EnterAdharNumber")}
                  size="small"
                  fullWidth
                  style={{ backgroundColor: "white" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  inputProps={{ maxLength: 12 }}
                  error={Boolean(formik.touched.aadhaar && formik.errors.aadhaar)}
                  helperText={formik.touched.aadhaar && formik.errors.aadhaar}
                />
              </Grid>


              {/* <Grid item lg={4} xs={12}>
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
            </Grid> */}

              {/* <Grid item lg={4} xs={12}>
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
            </Grid> */}

              {/* Gender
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
            </Grid> */}

              {/* Address */}
              <Grid item lg={4} xs={12}>
                <TextField
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  id="companyAddress"
                  name="companyAddress"
                  label={
                    <span>
                      {t("text.companyAddress")} {" "}
                      {requiredFields.includes("companyAddress") && (
                        <span
                          style={{
                            color: formik.values.companyAddress ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.companyAddress}
                  // placeholder={t("text.EnterAdharNumber")}
                  size="small"
                  fullWidth
                  style={{ backgroundColor: "white" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  inputProps={{ maxLength: 12 }}
                  error={Boolean(formik.touched.companyAddress && formik.errors.companyAddress)}
                  helperText={formik.touched.companyAddress && formik.errors.companyAddress}
                />
              </Grid>

              {/* Pincode */}
              <Grid item lg={4} xs={12}>
                <TextField
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  id="pincode"
                  name="pincode"
                  label={
                    <span>
                      {t("text.pincode")} {" "}
                      {requiredFields.includes("pincode") && (
                        <span
                          style={{
                            color: formik.values.pincode ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.pincode}
                  // placeholder={t("text.EnterAdharNumber")}
                  size="small"
                  fullWidth
                  style={{ backgroundColor: "white" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  inputProps={{ maxLength: 12 }}
                  error={Boolean(formik.touched.pincode && formik.errors.pincode)}
                  helperText={formik.touched.pincode && formik.errors.pincode}
                />
                {/* {formik.touched.pincode && formik.errors.pincode ? (
                <div style={{ color: "red", margin: "5px" }}>
                  {formik.errors.pincode}
                </div>
              ) : null} */}
              </Grid>




              {/* Country */}
              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  fullWidth
                  id="country"
                  size="small"
                  // name="subscription.plan"
                  // options={["India"]}
                  value={companies?.country}
                  options={Country}
                  onChange={(event, newValue) => formik.setFieldValue("country", newValue?.label)}
                  onBlur={formik.handleBlur}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <span>
                          {t("text.country")} {" "}
                          {requiredFields.includes("country") && (
                            <span
                              style={{
                                color: formik.values.country
                                  ? "green"
                                  : "red",
                              }}
                            >
                              *
                            </span>
                          )}
                        </span>
                      }
                      // required
                      error={
                        Boolean(formik.touched.country) && Boolean(formik.errors.country)
                      }
                      helperText={formik.touched.country && formik.errors.country}
                    />
                  )}
                />
              </Grid>

              {/* State */}
              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  fullWidth
                  id="state"
                  size="small"
                  // name="subscription.plan"
                  // options={["Uttar Pradesh"]}
                  value={companies?.state}
                  options={StateOption}

                  onChange={(event, newValue) => formik.setFieldValue("state", newValue?.label)}
                  onBlur={formik.handleBlur}
                  renderInput={(params) => (
                    <TextField

                      {...params}
                      label={
                        <span>
                          {t("text.state")} {" "}
                          {requiredFields.includes("state") && (
                            <span
                              style={{
                                color: formik.values.city
                                  ? "green"
                                  : "red",
                              }}
                            >
                              *
                            </span>
                          )}
                        </span>
                      }
                      error={
                        Boolean(formik.touched.state) && Boolean(formik.errors.state)
                      }
                      helperText={formik.touched.state && formik.errors.state}
                    />
                  )}
                />
              </Grid>

              {/* City */}
              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      color: "black", // Ensure text is dark when disabled
                      WebkitTextFillColor: "black", // Override browser default
                    },
                  }}
                  fullWidth
                  id="city"
                  size="small"
                  // name="subscription.plan"
                  // options={["Kanpur"]}
                  value={companies?.city}
                  options={City}

                  onChange={(event, newValue) => formik.setFieldValue("city", newValue?.label)}
                  onBlur={formik.handleBlur}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <span>
                          {t("text.city")} {" "}
                          {requiredFields.includes("city") && (
                            <span
                              style={{
                                color: formik.values.city
                                  ? "green"
                                  : "red",
                              }}
                            >
                              *
                            </span>
                          )}
                        </span>
                      }
                      error={Boolean(formik.touched.city) && Boolean(formik.errors.city)}
                      helperText={formik.touched.city && formik.errors.city}
                    />
                  )}
                />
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
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            fullWidth
                            id="admin.name"
                            name="admin.name"
                            label={
                              <span>
                                {t("text.admin.name")} {" "}
                                {requiredFields.includes("adminName") && (
                                  <span
                                    style={{
                                      color: formik.values.country
                                        ? "green"
                                        : "red",
                                    }}
                                  >
                                    *
                                  </span>
                                )}
                              </span>
                            }
                            // label={t("text.admin.name")}
                            size="small"
                            // required={true}
                            value={formik.values.admin.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(formik.touched.admin?.name) && Boolean(formik.errors.admin?.name)}
                            helperText={formik.touched.admin?.name && formik.errors.admin?.name} />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <TextField
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            size="small" fullWidth
                            id="admin.email"
                            name="admin.email"
                            label={
                              <span>
                                {t("text.admin.email")} {" "}
                                {requiredFields.includes("adminEmail") && (
                                  <span
                                    style={{
                                      color: formik.values.admin.email
                                        ? "green"
                                        : "red",
                                    }}
                                  >
                                    *
                                  </span>
                                )}
                              </span>
                            }
                            // required={true}
                            value={formik.values.admin.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
                            error={formik.touched.admin?.email && Boolean(formik.errors.admin?.email)}
                            helperText={formik.touched.admin?.email && formik.errors.admin?.email} />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <TextField
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            size="small" fullWidth
                            id="admin.phone"
                            name="admin.phone"
                            label={
                              <span>
                                {t("text.admin.phone")} {" "}
                                {requiredFields.includes("adminPhone") && (
                                  <span
                                    style={{
                                      color: formik.values.admin.phone
                                        ? "green"
                                        : "red",
                                    }}
                                  >
                                    *
                                  </span>
                                )}
                              </span>
                            }
                            // required={true}
                            value={formik.values.admin.phone}
                            onChange={formik.handleChange} onBlur={formik.handleBlur}
                            error={formik.touched.admin?.phone && Boolean(formik.errors.admin?.phone)}
                            helperText={formik.touched.admin?.phone && formik.errors.admin?.phone} />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            fullWidth
                            id="admin.role"
                            size="small"
                            // name="subscription.plan"
                            value={companies?.admin.role}
                            options={roleList}
                            onChange={(event, newValue) => formik.setFieldValue("admin.role", newValue)}
                            onBlur={formik.handleBlur}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                // label={t("text.subscription.status.name")}
                                label={
                                  <span>
                                    {t("text.admin.role")} {" "}
                                    {requiredFields.includes("adminRole") && (
                                      <span
                                        style={{
                                          color: formik.values.admin.role
                                            ? "green"
                                            : "red",
                                        }}
                                      >
                                        *
                                      </span>
                                    )}
                                  </span>
                                }
                                // required
                                error={
                                  Boolean(formik.touched.admin?.role) && Boolean(formik.errors.admin?.role)
                                }
                                helperText={formik.touched.admin?.role && formik.errors.admin?.role}
                              />
                            )}
                          />
                        </Grid>



                      </Grid>
                    </AccordionDetails>
                  </Accordion>
                </Grid>


                {/* Subscription Details */}
                <Grid item sx={{ flex: 2 }}>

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
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            fullWidth
                            id="subscription.plan"
                            size="small"
                            // name="subscription.plan"
                            value={companies?.subscription.plan}
                            options={planValues}
                            onChange={(event, newValue) => formik.setFieldValue("subscription.plan", newValue)}
                            onBlur={formik.handleBlur}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={
                                  <span>
                                    {t("text.subscription.plan")} {" "}
                                    {requiredFields.includes("plan") && (
                                      <span
                                        style={{
                                          color: formik.values.subscription.plan
                                            ? "green"
                                            : "red",
                                        }}
                                      >
                                        *
                                      </span>
                                    )}
                                  </span>
                                }
                                // required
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
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            fullWidth
                            size="small"
                            id="subscription.fromDate"
                            name="subscription.fromDate"
                            // label={t("text.subscription.fromDate")} 
                            value={companies?.subscription.fromDate}
                            label={
                              <span>
                                {t("text.subscription.fromDate")} {" "}
                                {requiredFields.includes("fromDate") && (
                                  <span
                                    style={{
                                      color: formik.values.subscription.fromDate
                                        ? "green"
                                        : "red",
                                    }}
                                  >
                                    *
                                  </span>
                                )}
                              </span>
                            }
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            // value={formik.values.subscription.fromDate} onChange={formik.handleChange} onBlur={formik.handleBlur}
                            error={formik.touched.subscription?.fromDate && Boolean(formik.errors.subscription?.fromDate)}
                            helperText={formik.touched.subscription?.fromDate && formik.errors.subscription?.fromDate} />
                        </Grid>

                        {/* Plan ToDate */}

                        <Grid item xs={12} sm={6}>
                          <TextField
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            size="small"
                            fullWidth
                            id="subscription.toDate"
                            name="subscription.toDate"
                            value={companies?.subscription.toDate}
                            label={
                              <span>
                                {t("text.subscription.toDate")} {" "}
                                {requiredFields.includes("toDate") && (
                                  <span
                                    style={{
                                      color: formik.values.subscription.toDate
                                        ? "green"
                                        : "red",
                                    }}
                                  >
                                    *
                                  </span>
                                )}
                              </span>
                            }
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            // value={formik.values.subscription.toDate} 
                            onChange={formik.handleChange} onBlur={formik.handleBlur}
                            error={formik.touched.subscription?.toDate && Boolean(formik.errors.subscription?.toDate)}
                            helperText={formik.touched.subscription?.toDate && formik.errors.subscription?.toDate} />
                        </Grid>

                        {/* Status */}
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disabled
                            fullWidth
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            id="subscription.status"
                            size="small"
                            // name="subscription.plan"
                            options={statusValues}
                            value={companies?.subscription.status}
                            onChange={(event, newValue) => formik.setFieldValue("subscription.status", newValue)}
                            onBlur={formik.handleBlur}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                // label={t("text.subscription.status.name")}
                                label={
                                  <span>
                                    {t("text.subscription.status.name")} {" "}
                                    {requiredFields.includes("status") && (
                                      <span
                                        style={{
                                          color: formik.values.subscription.status
                                            ? "green"
                                            : "red",
                                        }}
                                      >
                                        *
                                      </span>
                                    )}
                                  </span>
                                }
                                // required
                                error={
                                  Boolean(formik.touched.subscription?.status) && Boolean(formik.errors.subscription?.status)
                                }
                                helperText={formik.touched.subscription?.status && formik.errors.subscription?.status}
                              />
                            )}
                          />
                        </Grid>
                      </Grid>
                    </AccordionDetails>
                  </Accordion>

                </Grid>

                {/* Databse */}
                <Grid item sx={{ flex: 2 }}>

                  <Accordion sx={{ boxShadow: "none", border: "1px solid #ddd" }}
                  //  expanded={expanded === "panel3"} onChange={handleChange("panel3")}
                  >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography variant="h6">Database Details</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            disabled
                            fullWidth
                            id="database.dbName"
                            name="database.dbName"
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            label={
                              <span>
                                {t("text.database.dbName")} {" "}
                                {requiredFields.includes("dbName") && (
                                  <span
                                    style={{
                                      color: formik.values.database.dbName
                                        ? "green"
                                        : "red",
                                    }}
                                  >
                                    *
                                  </span>
                                )}
                              </span>
                            }
                            // label={t("text.admin.name")}
                            size="small"
                            // required={true}

                            value={formik.values.database.dbName}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(formik.touched.database?.dbName) && Boolean(formik.errors.database?.dbName)}
                            helperText={formik.touched.database?.dbName && formik.errors.database?.dbName} />
                        </Grid>

                        {/* Database Enabled */}
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disabled
                            sx={{
                              "& .MuiInputBase-input.Mui-disabled": {
                                color: "black", // Ensure text is dark when disabled
                                WebkitTextFillColor: "black", // Override browser default
                              },
                            }}
                            fullWidth
                            id="database.backupEnabled"
                            size="small"
                            // name="subscription.plan"
                            options={statusBackup}
                            onChange={(event, newValue) => formik.setFieldValue("database.backupEnabled", newValue)}
                            onBlur={formik.handleBlur}
                            // value={companies?.database.backupEnabled}
                            value={companies?.database.backupEnabled === true ? "Active" : "Inactive"}

                            renderInput={(params) => (
                              <TextField
                                {...params}
                                // label={t("text.database.backupEnabled")}
                                label={
                                  <span>
                                    {t("text.database.backupEnabled")} {" "}
                                    {requiredFields.includes("backupEnabled") && (
                                      <span
                                        style={{
                                          color: formik.values.subscription.status
                                            ? "green"
                                            : "red",
                                        }}
                                      >
                                        *
                                      </span>
                                    )}
                                  </span>
                                }
                                // required
                                error={
                                  Boolean(formik.touched.database?.backupEnabled) && Boolean(formik.errors.subscription?.plan)
                                }
                                helperText={formik.touched.database?.backupEnabled && formik.errors.database?.backupEnabled}
                              />
                            )}
                          />
                        </Grid>

                      </Grid>

                    </AccordionDetails>
                  </Accordion>

                </Grid>

              </div>
              {/* Submit Button */}
              {/* <Grid item lg={6} sm={6} xs={12}>
              <Grid>
                <Button
                  type="button"
                  onClick={(e) => handleSaveClick(e)}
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
            </Grid> */}

              {/* Reset button */}
              {/* <Grid item lg={6} sm={6} xs={12}>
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
            </Grid> */}

            </Grid>
          </form>
        </CardContent>
      </div>
    </div>

  );
};

export default CreateCompany;
