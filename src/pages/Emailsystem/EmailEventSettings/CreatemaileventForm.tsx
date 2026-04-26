import {
    Autocomplete,
    Button,
    Card,
    CardContent,
    Grid,
    Divider,
    TextField,
    Typography,
    FormControlLabel,
    Box,
    Checkbox,
    Container
} from "@mui/material";
import React, { useState } from "react";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Flip, toast } from "react-toastify";
import api from "../../../utils/Url";
import { getApiErrorMessage, getMessageFromApiData } from "../../../api/errorMessage";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import ButtonWithLoader from "../../../utils/ButtonWithLoader";
import { getISTDate, getId } from '../../../utils/Constant';

const unitOptions = [
    { value: 'JobCardCreate', label: 'On Job Card Creation' },
    { value: 'JobCardComplete', label: 'On Job Card Completion' },
    { value: 'OutsourceServiceDelay', label: 'On Outsource Service Delay Reminder' },
];

const CreatemaileventForm = () => {
    const UserId = getId();
    const navigate = useNavigate();
    const { defaultValues } = getISTDate();
    const { EmpName } = useSelector((state: RootState) => state?.authSlice.loggedInUser);
    
    const [editorContent, setEditorContent] = useState<string>("");
    const [error, setError] = useState(false);

    const handleEditorChange = (content: any) => {
        setEditorContent(content);
        formik.setFieldValue("message", content);
        setError(content.trim() === "" || content === "<p><br></p>");
    };

    const formik = useFormik({
        initialValues: {
            eventId: 0,
            eventName: "",
            eventType: "",
            sendingType: "",
            message: "",
            isActive: true,
            createdBy: "",
            updatedBy: "",
            createdOn: defaultValues,
            updatedOn: defaultValues,
            srn: 0
        },
        validationSchema: Yup.object({
            eventName: Yup.string().required("Event Name is required*").min(2, "Event Name must be at least 2 characters").max(50, "Event Name cannot exceed 50 characters"),
            eventType: Yup.string().nullable().required("Event type is required*")
        }),
        onSubmit: async (values) => {
            if (editorContent.trim() === "" || editorContent === "<p><br></p>") {
                setError(true);
                return;
            }

            try {
                values.createdBy = EmpName;
                values.updatedBy = EmpName;
                values.message = editorContent;
                
                const response = await api.post(`/Comm/UpsertEventSetting`, values);
                if (response.data.status === 1) {
                    toast.success(response?.data?.message);
                    navigate(-1 || "/emailsystem/emaileventsettings");
                } else {
                    toast.error(getMessageFromApiData(response.data, "Request failed"));
                }
            } catch (error: any) {
                toast.error(getApiErrorMessage(error, "Request failed"), {
                    position: "top-center",
                    autoClose: 4000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: false,
                    draggable: true,
                    theme: "colored",
                    transition: Flip,
                });
            }
        },
    });

    const handleSubmitWrapper = async () => {
        if (editorContent.trim() === "" || editorContent === "<p><br></p>") {
            setError(true);
            return;
        }
        await formik.handleSubmit();
    };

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
                    <Grid container spacing={2}>
                        <Grid item lg={2} md={2} xs={2} marginTop={2}>
                            <Button
                                onClick={() => navigate(-1)}
                                variant="contained"
                                sx={{ backgroundColor: "blue", width: 20 }}
                            >
                                <ArrowBackSharpIcon />
                            </Button>
                        </Grid>

                        <Grid item lg={7} md={7} xs={7} alignItems="center" justifyContent="center">
                            <Typography gutterBottom variant="h5" sx={{ padding: "20px" }} align="center">
                                Add Email Event Setting
                            </Typography>
                        </Grid>
                    </Grid>
                    <Divider />
                    <br />
                    <form onSubmit={formik.handleSubmit}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={4} lg={4}>
                                <TextField
                                    name="eventName"
                                    label="Email Event Name"
                                    value={formik.values.eventName}
                                    onChange={formik.handleChange}
                                    required
                                    fullWidth
                                    size="small"
                                    error={formik.touched.eventName && Boolean(formik.errors.eventName)}
                                    helperText={formik.touched.eventName && formik.errors.eventName}
                                />
                            </Grid>

                            <Grid item lg={4} xs={12}>
                                <Autocomplete
                                    disablePortal
                                    options={formik.values.eventName ? unitOptions : []}
                                    disabled = {!formik.values.eventName}
                                    fullWidth
                                    size="small"
                                    onChange={(_, newValue: any) => {
                                        formik.setFieldValue("eventType", newValue?.value.toString());
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Email Event Type"
                                            required
                                            error={formik.touched.eventType && Boolean(formik.errors.eventType)}
                                            helperText={formik.touched.eventType && formik.errors.eventType}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item lg={3} md={6} xs={12}>
                                <FormControlLabel
                                    id="isActive"
                                    name="isActive"
                                    value={formik.values.isActive}
                                    control={<Checkbox />}
                                    label="Is Active"
                                />
                            </Grid>

                            <Grid item lg={12} md={12} xs={12} marginTop={2}>
                                <ReactQuill
                                    id="message"
                                    theme="snow"
                                    value={editorContent}
                                    onChange={handleEditorChange}
                                    modules={modules}
                                    formats={formats}
                                />
                                {error && <p style={{ color: "red", marginTop: "5px" }}>Message is required*</p>}
                            </Grid>

                            <Grid item lg={6} sm={6} xs={12}>
                                <Grid>
                                    <ButtonWithLoader
                                        buttonText="Save"
                                        onClickHandler={handleSubmitWrapper}
                                        fullWidth
                                        disabled = {!formik.values.eventType}
                                        sx={{Opacity : !formik.values.eventType ? 0.5 : 1}}
                                    />
                                </Grid>
                            </Grid>

                            <Grid item lg={6} sm={6} xs={12}>
                                <Button
                                    type="reset"
                                    fullWidth
                                    style={{ backgroundColor: "#F43F5E", color: "white", marginTop: "10px" }}
                                    onClick={() => formik.resetForm()}
                                >
                                    Reset
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </CardContent>
            </Box>
        </Container>
    );
};

const modules = {
    toolbar: [
        [{ header: "1" }, { header: "2" }],
        [{ font: [] }],
        [{ size: ["small", false, "large", "huge"] }],
        ["bold", "italic", "underline", "strike"],
        [{ color: [] }, { background: [] }],
        ["blockquote", "code-block"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ indent: "-1" }, { indent: "+1" }],
        [{ align: [] }],
        ["link", "image", "video"],
        ["clean"],
    ],
};

const formats = ["header", "font", "size", "bold", "italic", "underline", "strike", "color", "background", "script", "list", "bullet", "indent", "align", "link", "image", "video", "code-block"];

export default CreatemaileventForm;
