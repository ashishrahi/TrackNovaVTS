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

type Props = {};


const unitOptions = [
    { value: 'Immediately', label: 'Immediately' },
    { value: 'Scheduled', label: 'Scheduled' },
    { value: 'Repeated', label: 'Repeated' },
    { value: 'Complete', label: 'Complete' },
];



const CreatemailcampgiontForm = (props: Props) => {
    const [status, setStatus] = useState('');
    const handleStatusChange = (event: any, newValue: any) => {
        setStatus(newValue?.value || '');
    };
    let navigate = useNavigate();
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
    const { roles } = useSelector((state: RootState) => state?.authSlice?.authUserData?.data?.userDetail)

    const role = Array.isArray(roles) && roles.length > 0 ? roles[0] : "NA";

    useEffect(() => {
        const currentTime = new Date();
        setToTime(formatTime(currentTime))
        //  getempData();
        getgroupData();
        getTemplateDta();
        getEmpData();
    }, []);



    const getEmpData = async () => {
        const collectData = {
            orderby: "",
            pageNo: 0,
            pageSize: 0,
            intnotnullvalue1: 0,
            userId: "",
            str1: "",
            str2: "",
            str3: "",
            str4: "",
            str5: "",
            intvalue1: 0,
            intvalue2: 0,
            intvalue3: 0,
            intvalue4: 0,
            intnotnullvalue2: 0,
            intnotnullvalue3: 0,
            dec1: 0,
            dec2: 0,
            dec3: 0,
            dec4: 0,
            flag: true,
            data: "",
            success: true,
            error: "",
            selectPerindex: 0,
            show: true,
        };

        const response = await api.post("Employee/GetEmployee", collectData);
        const data = response?.data?.data;

        let arr = data && data.length > 0 && data.filter((item: any) => item.email !== "mailnotexists@gmail.com");

        arr = arr && arr.length > 0 && arr.map((item: any) => ({
            label: item.empName,
            value: item.empid,
            email: item.email,
            phone: item.empMobileNo
        }));
        setempOption([{ label: "Select All", value: "selectAll" }, ...arr]);
    };

    const handleChange = (event: any, newValue: any) => {
        let updatedList;

        if (newValue.some((option: any) => option.value === "selectAll")) {
            if (newValue.length === empOption.length) {
                // Deselect all
                updatedList = [];
            } else {
                // Select all
                updatedList = empOption.slice(1); // Exclude "Select All" from being selected
            }
        } else {
            updatedList = newValue;
        }

        // console.log("updatedList", updatedList)
        // const filteredAccordingToEmail = updatedList.filter((employee:any) => employee.email !== "mailnotexists@gmail.com")

        // console.log("filteredAccordingToEmail", filteredAccordingToEmail.length)

        const memberId = updatedList.map((item: any) => ({
            id: 0,
            campaignId: 0,
            groupId: 0,
            memberId: item.value || null,
            message: "", // backend will put
            emailId: item.email || null,
            mobileNo: item.phone || null,
            receiverType: Empid === item.value ? role : "Employee",
            name: item.label,
            isSelected: true,

        }));
        formik.setFieldValue("listMembers", memberId);
    };



    const getgroupData = async () => {
        try {
            const collectData = {
                "orderby": "",
                "pageNo": 0,
                "pageSize": 0,
                "intnotnullvalue1": 0,
                "userId": "",
    
                "str1": "",
                "str2": "",
                "str3": "",
                "str4": "",
                "str5": "",
                "intvalue1": 0,
                "intvalue2": 0,
                "intvalue3": 0,
                "intvalue4": 0,
                "intnotnullvalue2": 0,
                "intnotnullvalue3": 0,
                "dec1": 0,
                "dec2": 0,
                "dec3": 0,
                "dec4": 0,
                "flag": true,
                "data": "",
                "success": true,
                "error": "",
                "selectPerindex": 0,
                "show": true
            };
            const response = await api.post(`Comm/GetCommGroup`, collectData);
            const data = response?.data?.data;
            const arr = [];
            for (let index = 0; index < data.length; index++) {
                arr.push({
                    label: data[index]["name"],
                    value: data[index]["groupId"],
                });
            }
            setgroupOption(arr);
        } catch (error:any) {
            if (error.response) {
                toast.error(error.response.data?.message || "Failed to fetch employee data.");
              } else if (error.request) {
                toast.error("No response from server. Please check your internet connection.");
              } else {
                toast.error("An unexpected error occurred. Please try again.");
              }
        }
      
    };

    const getTemplateDta = async () => {
        const collectData = {
            "orderby": "",
            "pageNo": 0,
            "pageSize": 0,
            "intnotnullvalue1": 0,
            "userId": "",

            "str1": "",
            "str2": "",
            "str3": "",
            "str4": "",
            "str5": "",
            "intvalue1": 0,
            "intvalue2": 0,
            "intvalue3": 0,
            "intvalue4": 0,
            "intnotnullvalue2": 0,
            "intnotnullvalue3": 0,
            "dec1": 0,
            "dec2": 0,
            "dec3": 0,
            "dec4": 0,
            "flag": true,
            "data": "",
            "success": true,
            "error": "",
            "selectPerindex": 0,
            "show": true
        };
        const response = await api.post(`Comm/GetCampaignTemplate`, collectData);
        const data = response.data.data;
        const arr = [];
        for (let index = 0; index < data.length; index++) {
            arr.push({
                label: data[index]["template"],
                value: data[index]["templateId"],
            });

        }
        setTemplateOpation(arr);
    };

    // For Email only campaign
    const formik = useFormik({
        initialValues: {
            "campaignId": 0,
            "campaignName": "",
            "campaignDate": defaultValues,
            "campaignType": "Email",
            "tamplateId": 0,
            "message": "",
            "status": "",
            "fromDate": defaultValues,
            "toDate": defaultValues,
            "toTime": "",
            "createdBy": EmpName,
            "updatedBy": EmpName,
            "createdOn": defaultValues,
            "updatedOn": defaultValues,
            "listGroups": [],
            "listMembers": [],
            "srno": 0,
            "isExecute": true


        },

        validationSchema: Yup.object({
            campaignName: Yup.string()
                .required("Campaign Name is required")
                .min(2, "Campaign Name must be at least 2 characters")
                .max(50, "Campaign Name cannot exceed 50 characters"),
            campaignDate: Yup.string().required('Campaign Date')

        }),
        onSubmit: async (values) => {



            values.toTime = toTime.toString();
            values.createdBy = EmpName;
            values.updatedBy = EmpName;
            // values.message = ""
            // console.log("values1",values)

            const response = await api.post(
                `Comm/UpsertCampaign`, values
                // { ...values, indentinv: validTableData }
            );
            // console.log("to time", values)
            if (response.data.status === 1) {
                setToaster(false);
                toast.success(response.data.message);
                navigate("/emailsystem/emailcampaign");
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
                                {t("text.SendEmail")}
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
                            {/* <Grid item lg={4} xs={12}>
                                <TextField
                                    id="campaignName"
                                    name="campaignName"
                                    label={
                                        <CustomLabel text={t("text.Emailcampaigname")} required={false} />
                                    }
                                    value={formik.values.campaignName}
                                    placeholder={t("text.Emailcampaigname")}
                                    size="small"
                                    fullWidth
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}

                                />
                            </Grid> */}


                            {/* <Grid item xs={12} lg={4}>
                                <TranslateTextField
                                    label={t("text.Emailcampaigname")}
                                    value={formik.values.campaignName}
                                    onChangeText={(text: string) => formik.setFieldValue("campaignName", text)}
                                    required={true}
                                    lang={lang}
                                />
                                {formik.touched.campaignName && formik.errors.campaignName ? (
                                    <div style={{ color: "red", margin: "5px" }}>
                                        {formik.errors.campaignName}
                                    </div>
                                ) : null}
                            </Grid> */}

                            <Grid item xs={12} lg={4}>
                                <TextField
                                    label={t("text.Emailcampaigname")}
                                    value={formik.values.campaignName}
                                    onChange={(e) => formik.setFieldValue("campaignName", e.target.value)}
                                    required={true}
                                    fullWidth
                                    size="small"
                                    error={formik.touched.campaignName && Boolean(formik.errors.campaignName)}
                                    helperText={formik.touched.campaignName && formik.errors.campaignName}
                                />
                               
                            </Grid>

                            <Grid item xs={12} sm={4} lg={4}>
                                <TextField
                                    label={
                                        <CustomLabel
                                            text={t("text.Emailcampgiandate")}
                                            required={false}
                                        />
                                    }
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    name="campaignDate"
                                    disabled ={!formik.values.campaignName}
                                    id="campaignDate"
                                    type="date"
                                    placeholder={t("text.Emailcampgiandate")}
                                    onChange={formik.handleChange}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>

                            <Grid item xs={12} sm={4} lg={4}>
                                <Autocomplete
                                    disablePortal
                                    id="combo-box-demo"
                                    options={formik.values.campaignName ? unitOptions : []}
                                    disabled ={!formik.values.campaignName}
                                    fullWidth
                                    size="small"
                                    onChange={(event: any, newValue: any) => {
                                        formik.setFieldValue("status", newValue?.value.toString());
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={<CustomLabel text={t("text.SelectStatus")} required={false} />}
                                        />
                                    )}
                                />
                            </Grid>

                            {/* <Grid item lg={4} xs={12}>
                                <Autocomplete
                                    disablePortal
                                    id="combo-box-demo"
                                    options={templateOption}
                                    fullWidth
                                    size="small"
                                    onChange={(event: any, newValue: any) => {
                                        formik.setFieldValue("tamplateId", newValue?.value.toString());
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={<CustomLabel text={t("text.Template")} required={false} />}
                                        />
                                    )}
                                />
                            </Grid> */}




                            {/* <Grid item lg={4} xs={12}>
                                <TextField
                                    label={
                                        <CustomLabel
                                            text={t("text.Emailfromdate")}
                                            required={false}
                                        />
                                    }
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    name="fromDate"
                                    id="fromDate"
                                    type="date"
                                    disabled
                                    placeholder={t("text.Emailfromdate")}
                                    onChange={formik.handleChange}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid> */}

                            <Grid item lg={4} xs={12}>
                                <TextField
                                    label={<CustomLabel text={t("text.Emailfromdate")} required={false} />}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    name="fromDate"
                                    type="date"
                                    disabled={formik.values.status !== "Scheduled"} // Enable only in "Scheduled" status
                                    placeholder={t("text.Emailfromdate")}
                                    onChange={formik.handleChange}
                                    InputLabelProps={{ shrink: true }}
                                    value={formik.values.fromDate}
                                />
                            </Grid>



                            <Grid item lg={4} xs={12}>
                                <TextField
                                    label={<CustomLabel text={t("text.EmailtoDate")} required={false} />}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    name="toDate"
                                    type="date"
                                    disabled={formik.values.status !== "Scheduled"} // Enable only in "Scheduled" status
                                    placeholder={t("text.EmailtoDate")}
                                    onChange={formik.handleChange}
                                    InputLabelProps={{ shrink: true }}
                                    value={formik.values.toDate}
                                />
                            </Grid>








                            {/* {formik.values.status !== "Immediately" && ( // Hide in "Scheduled" status */}
                            <Grid item lg={4} xs={12}>
                                <TextField
                                    label={<CustomLabel text={t("text.toTime")} required={true} />}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    name="toTime"
                                    type="time"
                                    disabled={formik.values.status === "Immediately" ? true : false}
                                    value={formik.values.toTime}
                                    onChange={(e) => {
                                        formik.setFieldValue("toTime", e.target.value);
                                    }}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            {/* )} */}

                            {/* Message */}

                            <Grid item lg={4} xs={12}>
                                <Autocomplete
                                    disablePortal
                                    id="combo-box-template"
                                    options={templateOption.map((option) => ({
                                        value: option.value.toString(),
                                        label: option.label,
                                    }))}
                                    disabled ={!formik.values.campaignName}
                                    fullWidth
                                    size="small"
                                    onChange={(event: any, newValue: { value: string; label: string } | null) => {
                                        formik.setFieldValue("tamplateId", newValue?.value || "");
                                        formik.setFieldValue("message", newValue?.label || "");
                                        console.log("newValue", newValue)
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={<CustomLabel text={t("text.Template")} required={false} />}
                                        />
                                    )}
                                />
                            </Grid>




                            {/* Group */}

                            <Grid item xs={12} sm={4} lg={4}>
                                <Autocomplete
                                    // disableCloseOnSelect
                                    // multiple
                                    id="combo-box-demo"
                                    options={groupOption}
                                    //getOptionLabel={(option: any) => option.label}
                                    fullWidth
                                    size="small"
                                    disabled = {!formik.values.tamplateId}
                                    onChange={(event, newValue: any) => {

                                        if (newValue) {
                                            const groupID = {
                                                id: 0,
                                                campaignId: 0,
                                                groupId: newValue.value, // Since it's single select
                                                memberId: 0,
                                                message: "",
                                                emailId: Email,
                                                mobileNo: "",
                                                receiverType: role,
                                                name: newValue.label,
                                                isSelected: true,
                                            };
                                            formik.setFieldValue("listGroups", [groupID]);
                                        } else {
                                            formik.setFieldValue("listGroups", null); // Handle clearing
                                        }
                                    }}
                                    getOptionLabel={(option: any) => option.label} // Ensure proper display
                                    isOptionEqualToValue={(option, value) => option.value === value.groupId} // Ensure matching
                                    // renderOption={(props, option, { selected }) => (
                                    //     <li {...props}>
                                    //         {/* <Checkbox
                                    //             checked={selected}
                                    //             style={{ marginRight: 8 }}
                                    //         /> */}
                                    //         {option.label}
                                    //     </li>
                                    // )}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={<CustomLabel text={t("text.listGroups")} />}
                                        />
                                    )}

                                />
                            </Grid>

                            {/* Members */}

                            <Grid item xs={12} sm={4} lg={4}>
                                <Autocomplete
                                    disableCloseOnSelect
                                    multiple
                                    options={empOption}
                                    getOptionLabel={(option) => option.label} // Display the label
                                    fullWidth
                                    size="small"
                                    //  value={formik.values.listMembers || []}
                                    onChange={handleChange}
                                    disabled={!formik.values.tamplateId}
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props} style={{ display: "flex", alignItems: "center" }}>
                                            <Checkbox
                                                checked={selected}
                                                style={{ marginRight: 8 }}
                                            />
                                            <span>{option.label}</span> {/* Ensure the label is displayed */}
                                        </li>
                                    )}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={<CustomLabel text={t("text.listMembers")} />}
                                        />
                                    )}
                                />
                            </Grid>






                            <Grid item lg={12} xs={12}>
                                <TextField
                                    label={t("text.message")}
                                    value={formik.values.message}
                                    onChange={formik.handleChange}
                                    required={false}
                                    fullWidth
                                    size="small"
                                    error ={formik.touched.message && Boolean(formik.errors.message)}
                                    helperText ={formik.touched.message && formik.errors.message}
                                />
                            </Grid>

                            <Grid item lg={6} sm={6} xs={12}>
                                <Button
                                    type="submit"
                                    fullWidth
                                    disabled={!formik.values.message}
                                    style={{
                                        backgroundColor: `var(--header-background)`,
                                        color: "white",
                                        marginTop: "10px",
                                        opacity: !formik.values.message ? 0.5 : 1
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

export default CreatemailcampgiontForm;
