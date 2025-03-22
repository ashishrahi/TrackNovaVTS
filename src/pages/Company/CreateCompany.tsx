import React, { useState, useEffect } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../../utils/Url";

const CreateCompany = () => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleAccordionChange = (panel: string) => (
    event: React.SyntheticEvent,
    isExpanded: boolean
  ) => {
    setExpanded(isExpanded ? panel : false);
  };

  const formik = useFormik({
    initialValues: {
      companyName: "",
      industryType: "",
      empFatherName: "",
      empMotherName: "",
      empMobileNo: "",
      email: "",
    },
    validationSchema: Yup.object({
      companyName: Yup.string().required("Company Name is required"),
      industryType: Yup.string().required("Industry Type is required"),
      empFatherName: Yup.string().required("Father's Name is required"),
      empMotherName: Yup.string().required("Mother's Name is required"),
      empMobileNo: Yup.string()
        .matches(/^[0-9]{10}$/, "Must be exactly 10 digits")
        .required("Mobile number is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await api.post("/company/create", values);
        console.log("Company created:", response.data);
      } catch (error) {
        console.error("Error creating company:", error);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Accordion expanded={expanded === "panel1"} onChange={handleAccordionChange("panel1")}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Company Details</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Company Name"
                name="companyName"
                value={formik.values.companyName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.companyName && Boolean(formik.errors.companyName)}
                helperText={formik.touched.companyName && formik.errors.companyName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Industry Type"
                name="industryType"
                value={formik.values.industryType}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.industryType && Boolean(formik.errors.industryType)}
                helperText={formik.touched.industryType && formik.errors.industryType}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      <Accordion expanded={expanded === "panel2"} onChange={handleAccordionChange("panel2")}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Personal Details</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Father's Name"
                name="empFatherName"
                value={formik.values.empFatherName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.empFatherName && Boolean(formik.errors.empFatherName)}
                helperText={formik.touched.empFatherName && formik.errors.empFatherName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Mother's Name"
                name="empMotherName"
                value={formik.values.empMotherName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.empMotherName && Boolean(formik.errors.empMotherName)}
                helperText={formik.touched.empMotherName && formik.errors.empMotherName}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      <Accordion expanded={expanded === "panel3"} onChange={handleAccordionChange("panel3")}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Contact Details</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Mobile Number"
                name="empMobileNo"
                value={formik.values.empMobileNo}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.empMobileNo && Boolean(formik.errors.empMobileNo)}
                helperText={formik.touched.empMobileNo && formik.errors.empMobileNo}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
        Submit
      </Button>
    </form>
  );
};

export default CreateCompany;