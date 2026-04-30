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
    Select,
    RadioGroup,
    Checkbox,
    Container
} from "@mui/material";
import React, { useState } from "react";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
// import selecteddata from "../dpdata";
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';import { Navigate, useNavigate, useLocation } from "react-router-dom";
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
type Props = {};
const Createdesignationform = (props: Props) => {

    let navigate = useNavigate();
    const { t } = useTranslation();
    const [lang, setLang] = useState<Language>("en");
    const [selectedValue, setSelectedValue] = useState('');
    const { defaultValues } = getISTDate();
    const [ZoneOption, setZoneOption] = useState([{ value: "-1", label: t("text.SelectZone") }]);
    const [toaster, setToaster] = useState(false);



    const handleConversionChange = (params: any, text: string) => {
        formik.setFieldValue(params, text);
    };

    const formik = useFormik({
        initialValues: {
            "designationId": -1,
            "designationName": "",
            "designationCode": "",
            "createdBy": "",
            "updatedBy": "",
            "createdOn": defaultValues,
            "updatedOn": defaultValues



        },

        validationSchema: Yup.object({
            designationName: Yup.string()
                .required("Designation Name is required")
                .min(2, "Designation Name must be at least 2 characters")
                .max(50, "Designation Name cannot exceed 50 characters"),

        }),
        onSubmit: async (values) => {

            const response = await api.post(
                `Designation/AddUpdateDesignationmaster`,
                { ...values }
            );
            if (response.data.isSuccess) {
                setToaster(false);
                toast.success(response.data.mesg);
                navigate("/Employee/designation");
            } else {
                setToaster(true);
                toast.error(response.data.mesg);
            }
        },
    });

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
                                {t("text.AddDesignation")}
                            </Typography>
                        </Grid>

                        <Grid item lg={3} md={3} xs={3} marginTop={3}>
                            <select
                                className="language-dropdown"
                                value={lang}
                                onChange={(e) => setLang(e.target.value as Language)}
                            >
                                {Languages.map((l) => (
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
                                        {formik.errors.designationName}
                                    </div>
                                ) : null}
                            </Grid>

                            <Grid item lg={4} md={6} xs={12}>
                                <TextField
                                    label={<CustomLabel text={t("text.EnterDesignationCode")} required={false} />}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    name="designationCode"
                                    id="designationCode"
                                    value={formik.values.designationName ? formik.values.designationCode : ""}
                                    disabled={!formik.values.designationName}
                                    onChange={(e) => handleConversionChange('designationCode', e.target.value)}
                                    error={formik.touched.designationCode && Boolean(formik.errors.designationCode)}
                                    helperText={formik.touched.designationCode && formik.errors.designationCode}
                                />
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
                                        {t("text.save")}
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

export default Createdesignationform;
