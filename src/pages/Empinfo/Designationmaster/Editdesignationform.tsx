import {
    Autocomplete,
    Button,
    Card,
    CardContent,
    Grid,
    Divider, Table,
    MenuItem,
    TextField,
    Typography,
    TextareaAutosize,
    FormGroup,
    FormControlLabel,
    Box,
    Radio,
    RadioGroup,
    Select,
    Checkbox,
    Container
} from "@mui/material";
import React, { useEffect, useState } from "react";
import selecteddata from "../dpdata";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";import { Navigate, useNavigate, useLocation } from "react-router-dom";
import HOST_URL from "../../../utils/Url";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import CustomLabel from "../../../CustomLable";
import api from "../../../utils/Url";
import { Language } from "react-transliterate";
import Languages from "../../../Languages";
import DeleteIcon from '@mui/icons-material/Delete';
import { getISTDate } from "../../../utils/Constant";
import TranslateTextField from "../../../TranslateTextField";
import dayjs from "dayjs";

type Props = {};



const Editdesignationform = (props: Props) => {
    let navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const [lang, setLang] = useState<Language>("en");
    const { defaultValues } = getISTDate();
    const formik = useFormik({
        initialValues: {
            "designationId": location.state.designationId,
            "designationName": location.state.designationName,
            "designationCode": location.state.designationCode,
            "createdBy": "",
            "updatedBy": "",
            "createdOn": defaultValues,
            "updatedOn": defaultValues
        },
        onSubmit: async (values, { setSubmitting,resetForm }) => {
            try {
              const response = await api.post(
                "Designation/AddUpdateDesignationmaster",
                { ...values }
              );
          
              if (response?.data?.isSuccess === 1) {
                toast.success(response?.data?.mesg);
                navigate("/Employee/designation");
                resetForm();
              } else {
                toast.error(response?.data?.mesg || "Something went wrong.");
              }
            } catch (error) {
              console.error("Error submitting form:", error);
              toast.error("Failed to submit the form. Please try again.");
            } finally {
              setSubmitting(false); // Stops Formik's submission state
            }
          },
          

    });

    const handleConversionChange = (params: any, text: string) => {
        formik.setFieldValue(params, text);
    };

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

                    <Grid item xs={12} container spacing={2} >
                        <Grid item lg={2} md={2} xs={2} marginTop={2}>
                            <Button
                                type="submit"
                                onClick={() => back(-1)}
                                variant="contained"
                                style={{
                                    backgroundColor: "blue",
                                    width: 20,
                                }}
                            >
                                <ArrowBackSharpIcon />
                            </Button>
                        </Grid>
                        <Grid item lg={7} md={7} xs={7} alignItems="center" justifyContent="center">
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{ padding: "20px" }}
                                align="center"
                            >
                                {t("text.editDesignation")}
                            </Typography>
                        </Grid>

                        <Grid item lg={3} md={3} xs={3} marginTop={3}>
                            <select
                                className="language-dropdown"
                                value={lang}
                                onChange={(e) => setLang(e.target.value as Language)}
                            >
                                {Languages.map((l: any) => (
                                    <option key={l.value} value={l.value}>
                                        {l.label}
                                    </option>
                                ))}
                            </select>
                        </Grid>
                    </Grid>
                    <Divider />
                    <br />
                    <form onSubmit={formik.handleSubmit}>
                        {toaster === false ? "" : <ToastApp />}
                        <Grid item xs={12} container spacing={2}>
                        <Grid item lg={4} md={6} xs={12}>
  <TextField
    label={<CustomLabel text={t("text.EnterDesignation")} required={true} />}
    variant="outlined"
    fullWidth
    size="small"
    name="designationName"
    id="designationName"
    value={formik.values.designationName}
    onChange={(e) => handleConversionChange('designationName', e.target.value)}
  />
  {formik.touched.designationName && formik.errors.designationName ? (
    <div style={{ color: "red", margin: "5px" }}>
      {/* {formik.errors.designationName} */}
    </div>
  ) : null}
</Grid>

<Grid item lg={4} md={6} xs={12}>
  <TextField
    label={<CustomLabel text={t("text.EnterDesignationCode")} />}
    variant="outlined"
    fullWidth
    size="small"
    name="designationCode"
    id="designationCode"
    value={formik.values.designationCode}
    onChange={(e) => handleConversionChange('designationCode', e.target.value)}
  />
  {formik.touched.designationCode && formik.errors.designationCode ? (
    <div style={{ color: "red", margin: "5px" }}>
      {/* {formik.errors.designationCode} */}
    </div>
  ) : null}
</Grid>

                            <Grid item lg={6} sm={6} xs={12}>
                                <Grid>
                                    <Button
                                        type="submit"
                                        fullWidth
                                        style={{
                                            backgroundColor: `var(--header-background)`,
                                            color: "white",
                                            marginTop: "10px",
                                        }}
                                    >
                                        {t("text.update")}
                                    </Button>
                                </Grid>
                            </Grid>

                            <Grid item lg={6} sm={6} xs={12}>
                                <Button
                                    type="reset"
                                    fullWidth
                                    style={{
                                        backgroundColor: "#F43F5E",
                                        color: "white",
                                        marginTop: "10px",
                                    }}
                                    onClick={(e: any) => formik.resetForm()}
                                >
                                    {t("text.reset")}
                                </Button>
                            </Grid>

                        </Grid>
                    </form>
                </CardContent>
            </div>
        </Container>
    );
};

export default Editdesignationform;