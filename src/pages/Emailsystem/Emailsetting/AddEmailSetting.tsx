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
    Container,
    InputAdornment,
    IconButton
} from "@mui/material";
import React, { useEffect, useState } from "react";
//import selecteddata from "../dpdata";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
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
import selecteddata from "../../Empinfo/dpdata";
import moment from "moment";
import TranslateTextField from "../../../TranslateTextField";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { Visibility, VisibilityOff } from "@mui/icons-material";

type Props = {};


const unitOptions = [
    { value: 'Immediately', label: 'Immediately' },
    { value: 'Scheduled', label: 'Scheduled' },
    { value: 'Repeated', label: 'Repeated' },
    { value: 'Complete', label: 'Complete' },
];



const AddEmailSetting = (props: Props) => {
    const [status, setStatus] = useState('');
    const handleStatusChange = (event: any, newValue: any) => {
        setStatus(newValue?.value || '');
    };
    let navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const { t } = useTranslation();
    const [lang, setLang] = useState<Language>("en");
    // const [selectedValue, setSelectedValue] = useState('');
    const { defaultValues } = getISTDate();
    // const [ZoneOption, setZoneOption] = useState([{ value: "-1", label: t("text.SelectZone") }]);
    const [toaster, setToaster] = useState(false);
    const [toTime, setToTime] = useState<string>("");


    const [empOption, setempOption] = useState([
        { value: -1, label: t("text.empid") },
    ]);

    const [groupOption, setgroupOption] = useState([
        { value: -1, label: t("text.groupId") },
    ]);

    const [templateOption, setTemplateOpation] = useState([
        { value: -1, label: t("text.templateId") },
    ]);

    const formatTime = (date: Date) => {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    };

    const { EmpName, Email, Empid } = useSelector((state: RootState) => state?.authSlice?.loggedInUser)
    // loggerin user role.




    // For Email only campaign
    const formik = useFormik({
        initialValues: {
            "Id": 0,
            "userName": "",
            "email": "",
            "password": "",
            "host": "",
            "port": "",
            "isActive": true,
            "createdBy": EmpName,
            "updatedBy": EmpName,
            "createdOn": defaultValues,
            "updatedOn": defaultValues,
            "srno": 0,


        },

        // validationSchema: Yup.object({
        //     campaignName: Yup.string()
        //         .required("Campaign Name is required")
        //         .min(2, "Campaign Name must be at least 2 characters")
        //         .max(50, "Campaign Name cannot exceed 50 characters"),
        //     campaignDate: Yup.string().required('Campaign Date')

        // }),
        onSubmit: async (values) => {



            // values.toTime = toTime.toString();
            // values.createdBy = EmpName;
            // values.updatedBy = EmpName;
            // values.message = ""
            console.log("values1", values)

            const response = await api.post(
                `Comm/AddEmailSetting`, values
                // { ...values, indentinv: validTableData }
            );
            // console.log("to time", values)
            if (response.data.status === 1) {
                setToaster(false);
                toast.success(response.data.message);
                navigate("emailsystem/emailsettings");
            } else {
                setToaster(true);
                toast.error(response.data.message);
            }
        },
    });


    const back = useNavigate();


    return (
        <Container>
            <Box
                sx={{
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
                                {t("text.AddEmailSetting")}
                            </Typography>
                        </Grid>

                        <Grid item lg={3} md={3} xs={3} marginTop={3}>
                            <select
                                className="language-dropdown"
                                value={lang}
                                onChange={(e) => setLang(e.target.value as Language)}
                            >
                                {Languages.map((l, index) => (
                                    <option key={index + 10} value={l.value}>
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


                            {/* UserName */}
                            <Grid item xs={12} lg={4}>
                                <TextField
                                    label="User Name"
                                    value={formik.values.userName}
                                    onChange={(e) => formik.setFieldValue("userName", e.target.value)}
                                    required={true}
                                    fullWidth
                                    size="small"
                                    error={formik.touched.userName && Boolean(formik.errors.userName)}
                                    helperText={formik.touched.userName && formik.errors.userName}
                                />

                            </Grid>
                            {/* Email */}
                            <Grid item xs={12} lg={4}>
                                <TextField
                                    label="Email"
                                    type="Email"
                                    value={formik.values.userName ? formik.values.email : ""}
                                    disabled={!formik.values.userName}
                                    onChange={(e) => formik.setFieldValue("email", e.target.value)}
                                    required={true}
                                    fullWidth
                                    size="small"
                                    error={formik.touched.email && Boolean(formik.errors.email)}
                                    helperText={formik.touched.email && formik.errors.email}
                                />

                            </Grid>

                            {/* Password */}
                            <Grid item xs={12} lg={4}>
                                <TextField
                                    label="Password"
                                    type={showPassword ? "text" : "password"} // This line enables show/hide functionality
                                    value={formik.values.email ? formik.values.password : ""}
                                    disabled={!formik.values.email}
                                    onChange={(e) => formik.setFieldValue("password", e.target.value)}
                                    onBlur={formik.handleBlur}
                                    required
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
                                                <IconButton
                                                    onClick={() => setShowPassword((prev) => !prev)}
                                                    edge="end"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                    fullWidth
                                    size="small"
                                    error={formik.touched.password && Boolean(formik.errors.password)}
                                    helperText={formik.touched.password && formik.errors.password}
                                />
                            </Grid>

                            {/* Host */}
                            <Grid item xs={12} lg={4}>
                                <TextField
                                    label="Host"
                                    value={formik.values.password ? formik.values.host : ""}
                                    disabled={!formik.values.password}
                                    onChange={(e) => formik.setFieldValue("host", e.target.value)}
                                    required={true}
                                    fullWidth
                                    size="small"
                                    error={formik.touched.host && Boolean(formik.errors.host)}
                                    helperText={formik.touched.host && formik.errors.host}
                                />
                            </Grid>
                            {/* Port */}
                            <Grid item xs={12} lg={4}>
                                <TextField
                                    label="Port"
                                    value={formik.values.host ? formik.values.port : ""}
                                    disabled={!formik.values.host}
                                    onChange={(e) => formik.setFieldValue("port", e.target.value)}
                                    required={true}
                                    fullWidth
                                    size="small"
                                    error={formik.touched.port && Boolean(formik.errors.port)}
                                    helperText={formik.touched.port && formik.errors.port}
                                />
                            </Grid>







                            <Grid item lg={6} sm={6} xs={12}>
                                <Button
                                    type="submit"
                                    fullWidth
                                    disabled={!formik.values.port}
                                    style={{
                                        backgroundColor: `var(--header-background)`,
                                        color: "white",
                                        marginTop: "10px",
                                        opacity: !formik.values.port ? 0.5 : 1
                                    }}
                                >
                                    {t("text.save")}
                                </Button>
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
            </Box>
        </Container>
    );
};

export default AddEmailSetting;
