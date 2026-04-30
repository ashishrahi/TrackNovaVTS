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
  Container,
} from "@mui/material";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useEffect, useState } from "react";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import DeleteIcon from "@mui/icons-material/Delete";import { Navigate, useNavigate, useLocation } from "react-router-dom";
import HOST_URL from "../../../utils/Url";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import CustomLabel from "../../../CustomLable";
import api from "../../../utils/Url";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { getISTDate } from "../../../utils/Constant";
import { url } from "inspector";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
import dayjs from "dayjs";
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { jsPDF } from "jspdf";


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

const Editempform = (props: Props) => {

  const { defaultValues } = getISTDate();

  const { i18n, t } = useTranslation();

  const location = useLocation();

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
  const { isViewModal } = location.state || {};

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
        const arr = res?.data?.data?.map((item: any) => ({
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
        const arr = res?.data?.data?.map((item: any) => ({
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
    const data = response?.data?.data;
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
    const data = response && response?.data?.data;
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
    const data = response?.data?.data;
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

  // handlePdfClick
  const handlePdfClick = () => {
    const doc = new jsPDF();
    doc.text("Hello, this is your PDF content!", 10, 10); // Add text to PDF
    doc.save("employeeDetails.pdf");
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
        console.log("Base64 image data:", base64Data);

        // Convert Base64 to Uint8Array
        const byteArray = base64ToByteArray(base64Data);


        // Convert Uint8Array to base64 string
        const base64String = uint8ArrayToBase64(byteArray);

        // Set value in Formik
        formik.setFieldValue(params, base64String);

        let outputCheck =
          "data:image/png;base64," + formik.values.imageFile;

      } catch (error) {
        console.error("Error converting image file to Base64:", error);
      }
    }
  };

  let navigate = useNavigate();

  const [toaster, setToaster] = useState(false);

  const [option, setOption] = useState([
    {
      value: "-1",
      label: t("text.SelectGender"),
    },
  ]);

  const validationSchema = Yup.object({
    // EmpName
    empName: Yup.string().test(
      "required",
      t("text.EmpNameRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
    // EmpCode
    empCode: Yup.string().test(
      "required",
      t("text.EmpCodeRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
    // empFatherName
    empFatherName: Yup.string().test(
      "required",
      t("text.FatherNameRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
    // EmpMobileNo
    empMobileNo: Yup.string().test(
      "required",
      t("text.MobNoRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),

    empPanNumber: Yup.string()
      .matches(
        /^[A-Z]{3}[A-ZHPTCF][A-Z]\d{4}[A-Z]$/,
        'Invalid PAN format'
      )
      .required(t("text.PanNoRequired")),

    empDob: Yup.string().test(
      "required",
      t("text.DobRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
    // empJoiningDate: Yup.string().test(
    //   "required",
    //   t("text.JoiningDateRequired"),
    //   function (value: any) {
    //     return value && value.trim() !== "";
    //   }
    // ),

    // empJoiningDate
    empJoiningDate: Yup.date()
      .typeError(t("text.ValidDateRequired")) // Ensures a valid date format
      .required(t("text.JoiningDateRequired")),

    empDesignationId: Yup.string().test(
      "required",
      t("text.DesignationRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),

    empDeptId: Yup.string().test(
      "required",
      t("text.DepartmentRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),

    empPerAddress: Yup.string().test(
      "required",
      t("text.PermanentAddressRequired"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),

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
    email: Yup.string()
      .required(t("text.reqEmail"))
      .test(
        "is-valid-email",
        "Invalid email format",
        function (value: any) {
          const trimmedValue = value.trim();
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue);
        }
      ),
  });


  const formik = useFormik({

    initialValues: {

      empid: location.state.empid,
      empName: location.state.empName,
      empCode: location.state.empCode,
      empPerAddress: location.state.empPerAddress,
      empLocalAddress: location.state.empLocalAddress,
      empFatherName: location.state.empFatherName,
      empspauseName: location.state.empspauseName,
      empMotherName: location.state.empMotherName,
      empMobileNo: location.state.empMobileNo,
      empStatus: location.state.empStatus,
      empPanNumber: location.state.empPanNumber,
      empAddharNo: location.state.empAddharNo,
      empDob: dayjs(location.state.empDob).format("YYYY-MM-DD"),
      empJoiningDate: dayjs(location.state.empJoiningDate).format("YYYY-MM-DD"),
      empretirementDate: dayjs(location.state.empretirementDate).format("YYYY-MM-DD"),

      empPincode: location.state.empPincode,
      roleId: location.state.roleId,
      imageFile: location.state.imageFile,
      signatureFile: location.state.signatureFile,
      email: location.state.email,
      dlno: location.state.dlno,
      gender: location.state.gender,
      sortOrder: location.state.sortOrder,
      isActive: location.state.isActive,
      user_ID: location.state.user_ID,
      empDesignationId: location.state.empDesignationId,
      empDeptId: location.state.empDeptId,
      empStateId: location.state.empStateId,
      empCountryID: location.state.empCountryID,
      empCityId: location.state.empCityId,
      "departmentName": location.state.departmentName,
      "designationName": location.state.designationName,


      "registerModel": {
        "id": "",
        "username": "",
        "email": "user@example.com",
        "password": "1234",
        "role": ""
      },
      "userPermission": [
      ],
      "checked": true

    },
    validationSchema: validationSchema,

    onSubmit: async (values) => {
      // console.log("initialValues", values)
      try {
        // console.log("Values is............", values)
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
        // console.log(error);
        setToaster(true);
        // console.error("Error:", error);
        toast.error("An error occurred. Please try again.");
      }
    },
  });

  const requiredFields = [
    "empName",
    "empCode",
    "empPerAddress",
    "empFatherName",
    "empMobileNo",
    "empPanNumber",
    "empDob",
    "empJoiningDate",
    "empDesignationId",
    "empDeptId",
    "empAddharNo",
    "email",
    "empPincode"
  ];

  const back = useNavigate();

  return (
    <Container>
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
          {isViewModal ? <Button
            disableRipple
            onClick={handlePdfClick}

          >
            <PictureAsPdfIcon
              style={{
                fontSize: "25px",
                color: "darkred",
                cursor: "pointer",
                marginBottom: '20px'
              }}
            /></Button> :
            ""}
          <Typography
            variant="h5"
            textAlign="center"
            style={{ fontSize: "18px", fontWeight: 500 }}
          >
            {isViewModal ? t("text.ViewEmployeeRegistration") : t("text.EditEmployeeRegistration")}
          </Typography>


          <Grid item sm={4} xs={12}>
            <Typography style={{ marginTop: "-75px" }}>
              <Button
                type="submit"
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
          <form onSubmit={formik.handleSubmit}>
            {toaster === false ? "" : <ToastApp />}
            <Grid item xs={12} container spacing={2}>
              <Grid item lg={4} xs={12}>

                <TextField
                  id="empName"
                  name="empName"
                  label={isViewModal ? "Employee Name" :
                    <span>
                      {t("text.EnterEmployeeName")} {" "}
                      {requiredFields.includes("empName") && (
                        <span
                          style={{
                            color: formik.values.empName ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.empName}
                  disabled={isViewModal}
                  // placeholder={t("text.EnterEmployeeName")}
                  size="small"
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        border: "none", // remove the outline
                      },
                    },
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                    borderColor:
                      formik.touched.empName && formik.errors.empName
                        ? "red"
                        : "initial",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.empName && Boolean(formik.errors.empName)}
                  helperText={formik.touched.empName && formik.errors.empName}
                />

              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empCode"
                  name="empCode"
                  disabled={isViewModal}
                  label={isViewModal ? "Employee Code" :
                    <span>
                      {t("text.EnterEmployeeCode")} {" "}
                      {requiredFields.includes("empCode") && (
                        <span
                          style={{
                            color: formik.values.empCode ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.empCode}
                  placeholder={t("text.EnterEmployeeCode")}
                  size="small"
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),

                    borderColor:
                      formik.touched.empCode && formik.errors.empCode
                        ? "red"
                        : "initial",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.empCode && Boolean(formik.errors.empCode)}
                  helperText={formik.touched.empCode && formik.errors.empCode}
                />

              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empFatherName"
                  name="empFatherName"
                  disabled={isViewModal}

                  label={isViewModal ? "Father Name" :
                    <span>
                      {t("text.EnterFatherName")} {" "}
                      {requiredFields.includes("empFatherName") && (
                        <span
                          style={{
                            color: formik.values.empFatherName ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.empFatherName}
                  placeholder={t("text.EnterFatherName")}
                  size="small"
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  inputProps={{ pattern: "[A-Za-z\\s'-]*" }}
                />
                {formik.touched.empFatherName && formik.errors.empFatherName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empFatherName)}
                  </div>
                ) : null}
              </Grid>



              <Grid item lg={4} xs={12}>
                <TextField
                  id="empMotherName"
                  disabled={isViewModal}
                  name="empMotherName"
                  label={isViewModal ? "Mother Name" : t("text.EnterMotherName")}
                  value={formik.values.empMotherName}
                  placeholder={t("text.EnterMotherName")}
                  size="small"
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),

                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empMobileNo"
                  disabled={isViewModal}
                  name="empMobileNo"
                  inputProps={{ maxLength: 10 }}
                  label={isViewModal ? "Mobile No" :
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
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),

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
                    {String(formik.errors.empMobileNo)}
                  </div>
                ) : null}
              </Grid>



              <Grid item lg={4} xs={12}>
                <TextField
                  id="email"
                  name="email"
                  disabled={isViewModal}

                  label={isViewModal ? "Email" :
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
                  sx={{   // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.email)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empPanNumber"
                  name="empPanNumber"
                  disabled={isViewModal}

                  label={isViewModal ? "PAN Number" :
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
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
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
                    {String(formik.errors.empPanNumber)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empAddharNo"
                  name="empAddharNo"
                  disabled={isViewModal}
                  label={isViewModal ? "AddharNo" :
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
                  sx={{  // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  inputProps={{ maxLength: 12 }}
                />
                {formik.touched.empAddharNo && formik.errors.empAddharNo ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empAddharNo)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="dlno"
                  name="dlno"
                  disabled={isViewModal}
                  label={isViewModal ? "Driving License" : t("text.EnterDrivingLicense")}
                  value={formik.values.dlno}
                  placeholder={t("text.EnterDrivingLicense")}
                  size="small"
                  fullWidth
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empDob"
                  type="date"
                  name="empDob"
                  disabled={isViewModal}
                  label={isViewModal ? "DOB" :
                    <span>
                      {t("text.EnterDOB")} {" "}
                      {requiredFields.includes("empDob") && (
                        <span
                          style={{
                            color: formik.values.empDob ? "green" : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.empDob}
                  placeholder={t("text.EnterDOB")}
                  size="small"
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                    borderColor:
                      formik.touched.empDob && formik.errors.empDob
                        ? "red"
                        : "initial",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  InputLabelProps={{ shrink: true }}
                />
                {formik.touched.empDob && formik.errors.empDob ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.empDob}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empJoiningDate"
                  name="empJoiningDate"
                  disabled={isViewModal}
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  label={isViewModal ? "Joining Date" :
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
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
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
                  disabled={isViewModal}
                  name="empretirementDate"
                  label={isViewModal ? "Retirement Date" : t("text.EnterRetirementDate")}
                  value={formik.values.empretirementDate}
                  placeholder={t("text.EnterRetirementDate")}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  type="date"
                  fullWidth
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Grid>

              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={EmpDesignation}
                  disabled={isViewModal}
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  size="small"
                  value={
                    EmpDesignation.find(
                      (option: any) => option.value === formik.values.empDesignationId
                    ) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("empDesignationId", newValue?.value);
                    formik.setFieldTouched("empDesignationId", true);
                    formik.setFieldTouched("empDesignationId", false);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={isViewModal ? "Designation" :
                        <span>
                          {t("text.SelectDesignation")} {" "}
                          {requiredFields.includes("empDesignationId") && (
                            <span
                              style={{
                                color: formik.values.empDesignationId
                                  ? "green"
                                  : "red",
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
                {formik.touched.empDesignationId &&
                  formik.errors.empDesignationId ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empDesignationId)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={Department}
                  disabled={isViewModal}
                  fullWidth
                  size="small"
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  value={
                    Department.find(
                      (option: any) => option.value === formik.values.empDeptId
                    ) || null // Ensure it's either a matching option or null
                  }
                  onChange={(event, newValue: any) => {
                    if (newValue) {
                      formik.setFieldValue("empDeptId", newValue.value);
                    } else {
                      formik.setFieldValue("empDeptId", ""); // Reset if no selection
                    }
                    formik.setFieldTouched("empDeptId", true);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={isViewModal ? "Department" :
                        <span>
                          {t("text.SelectDepartment")}{" "}
                          {requiredFields.includes("empDeptId") && (
                            <span
                              style={{
                                color: formik.values.empDeptId ? "green" : "red",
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
                {formik.touched.empDeptId && formik.errors.empDeptId ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empDeptId)}
                  </div>
                ) : null}
              </Grid>


              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  disabled={isViewModal}
                  options={Country}
                  fullWidth
                  size="small"
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  value={
                    Country.find(
                      (option: any) => option.value === formik.values.empCountryID
                    ) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("empCountryID", newValue?.value);
                    // if (newValue) {
                    //   getState(newValue?.value);
                    // }
                    formik.setFieldTouched("empCountryID", true);
                    formik.setFieldTouched("empCountryID", false);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={isViewModal ? "Country" :
                        <span>
                          {t("text.SelectCountry")}  {""}
                          {requiredFields.includes("empCountryID") && (
                            <span
                              style={{
                                color: formik.values.empCountryID
                                  ? "green"
                                  : "red",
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
                {formik.touched.empCountryID && formik.errors.empCountryID ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empCountryID)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  disabled={isViewModal}
                  id="combo-box-state"
                  options={StateOption} // State options
                  fullWidth
                  size="small"
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  value={
                    // Match the selected value with the options
                    StateOption.find((option: any) => option.value === formik.values.empStateId) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("empStateId", newValue?.value || null); // Update formik state
                    // if (newValue) {
                    //     getDistrict(newValue.value); // Fetch districts when state changes
                    // }
                    formik.setFieldTouched("empStateId", true); // Mark field as touched
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={isViewModal ? "State" :
                        <span>
                          {t("text.SelectState")}{" "}
                          {requiredFields.includes("empStateId") && (
                            <span
                              style={{
                                color: formik.values.empStateId ? "green" : "red", // Green if valid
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
              </Grid>


              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  disabled={isViewModal}
                  id="combo-box-city"
                  options={City} // City options
                  fullWidth
                  size="small"
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  value={
                    // Match the selected value with the options
                    City.find((option: any) => option.value === formik.values.empCityId) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("empCityId", newValue?.value || null); // Update formik city value
                    formik.setFieldTouched("empCityId", true); // Mark field as touched
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={isViewModal ? "City" :
                        <span>
                          {t("text.SelectCity")}{" "}
                          {requiredFields.includes("empCityId") && (
                            <span
                              style={{
                                color: formik.values.empCityId ? "green" : "red", // Green if valid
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
              </Grid>


              {/* <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={StateOption}
                  fullWidth
                  size="small"
                  value={
                    // Make sure the value is either the corresponding option object or null
                    StateOption.find((option: any) => option.value === formik.values.empStateId) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("empStateId", newValue?.value); // Update the empStateId in formik
                    if (newValue) {
                      getDistrict(newValue.value); // Fetch districts based on selected state
                    }
                    formik.setFieldTouched("empStateId", true); // Mark field as touched
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <span>
                          {t("text.SelectState")}{" "}
                          {requiredFields.includes("empStateId") && (
                            <span
                              style={{
                                color: formik.values.empStateId ? "green" : "red",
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
                {formik.touched.empStateId && formik.errors.empStateId ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empStateId)}
                  </div>
                ) : null}
              </Grid>


              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={City}
                  fullWidth
                  size="small"
                  value={
                    // Ensure we match the value correctly and return null if not found
                    City.find((option: any) => option.value === formik.values.empCityId) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("empCityId", newValue?.value); // Set the city value
                    formik.setFieldTouched("empCityId", true); // Mark field as touched
                    formik.setFieldTouched("empCityId", false); // Reset touched status
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={
                        <span>
                          {t("text.SelectCity")}{" "}
                          {requiredFields.includes("empCityId") && (
                            <span
                              style={{
                                color: formik.values.empCityId ? "green" : "red", // Green if selected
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
              </Grid> */}

              <Grid item lg={4} xs={12}>
                <Autocomplete
                  disablePortal
                  disabled={isViewModal}
                  id="combo-box-demo"
                  options={genderOptions}
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  fullWidth
                  size="small"
                  value={
                    genderOptions.find(
                      (option: any) => option.value + "" === formik.values.gender
                    ) || null
                  }
                  onChange={(event, newValue: any) => {
                    formik.setFieldValue("gender", newValue?.value + "");
                    formik.setFieldTouched("gender", true);
                    formik.setFieldTouched("gender", false);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={isViewModal ? "Gender" :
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
                    {String(formik.errors.gender)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empLocalAddress"
                  name="empLocalAddress"
                  disabled={isViewModal}
                  label={isViewModal ? "Local Address" : t("text.EnterLocalAddress")}
                  value={formik.values.empLocalAddress}
                  placeholder={t("text.EnterLocalAddress")}
                  inputProps={{}}
                  size="small"
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                  }}
                  type="text"
                  fullWidth
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empPerAddress"
                  name="empPerAddress"
                  disabled={isViewModal}
                  label={isViewModal ? "Permanent Address" :
                    <span>
                      {t("text.EnterPermanentAddress")} {" "}
                      {requiredFields.includes("empPerAddress") && (
                        <span
                          style={{
                            color: formik.values.empPerAddress
                              ? "green"
                              : "red",
                          }}
                        >
                          *
                        </span>
                      )}
                    </span>
                  }
                  value={formik.values.empPerAddress}
                  placeholder={t("text.EnterPermanentAddress")}
                  size="small"
                  fullWidth
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                    borderColor:
                      formik.touched.empPerAddress &&
                        formik.errors.empPerAddress
                        ? "red"
                        : "initial",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.empPerAddress && formik.errors.empPerAddress ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {String(formik.errors.empPerAddress)}
                  </div>
                ) : null}
              </Grid>

              <Grid item lg={4} xs={12}>
                <TextField
                  id="empPincode"
                  name="empPincode"
                  disabled={isViewModal}
                  sx={{
                    backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                    borderColor:
                      formik.touched.empPerAddress &&
                        formik.errors.empPerAddress
                        ? "red"
                        : "initial",
                  }}
                  label={isViewModal ? "Pincode" :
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
                    {String(formik.errors.empPincode)}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={4} lg={4}>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  disabled={isViewModal}
                  options={unitOptions}
                  sx={{
                    // backgroundColor: "white",
                    ...(isViewModal && {
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          border: "none", // remove the outline
                        },
                      },
                      "& .MuiInputBase-input.Mui-disabled": {
                        WebkitTextFillColor: "black", // normal font color
                        opacity: 1,                   // remove faded look
                      },
                      "& .Mui-disabled": {
                        color: "black",              // label or other text
                      },
                    }),
                    borderColor:
                      formik.touched.empPerAddress &&
                        formik.errors.empPerAddress
                        ? "red"
                        : "initial",
                  }}
                  fullWidth
                  size="small"
                  onChange={(event: any, newValue: any) => {
                    formik.setFieldValue("empStatus", newValue?.value.toString());
                  }}
                  value={formik.values.empStatus}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={<CustomLabel text={t("text.Status")} required={false} />}
                    />
                  )}
                />
              </Grid>

              <Grid container spacing={1} item>
                <Grid
                  xs={12}
                  md={4}
                  sm={4}
                  item
                  style={{ marginBottom: "30px", marginTop: "30px" }}
                >
                  {isViewModal ? "Photograph" : <TextField
                    type="file"
                    disabled={isViewModal}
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
                  />}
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
              </Grid>

              <Grid container spacing={1} item>
                <Grid
                  xs={12}
                  md={4}
                  sm={4}
                  item
                  style={{ marginBottom: "30px", marginTop: "30px" }}
                >
                  {isViewModal ? " Signature" :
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
                    />}    </Grid>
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
              </Grid>

              <Grid item lg={6} sm={6} xs={12}>
                <Grid>
                  {isViewModal ? "" : <Button
                    type="submit"
                    fullWidth
                    style={{
                      backgroundColor: "#059669",
                      color: "white",
                      marginTop: "10px",
                    }}
                  >
                    {t("text.update")}
                  </Button>}
                </Grid>
              </Grid>

              <Grid item lg={6} sm={6} xs={12}>
                {isViewModal ? "" : <Button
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
                </Button>}
              </Grid>

            </Grid>
          </form>
        </CardContent>
      </div>
    </Container>
  );
};

export default Editempform;
