import { Box, Button, Container, FormControl, Grid, InputLabel, MenuItem, Paper, Select, type SelectChangeEvent, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import PublicPageHero from "../../components/public/PublicPageHero";
import { VTS_BRAND, VTS_BRAND_HOVER } from "../../components/public/publicBrand";
import { Link as RouterLink } from "react-router-dom";

const fleetSizes = [
  { value: "1-20", label: "1 – 20 vehicles" },
  { value: "21-100", label: "21 – 100 vehicles" },
  { value: "101-500", label: "101 – 500 vehicles" },
  { value: "500+", label: "500+ vehicles" },
] as const;

const DemoPage = () => {
  const [extraNote, setExtraNote] = useState("");

  const formik = useFormik({
    initialValues: {
      companyName: "",
      email: "",
      phone: "",
      fleetSize: "",
    },
    validationSchema: Yup.object({
      companyName: Yup.string().required("Company name is required"),
      email: Yup.string().email("Valid work email required").required("Email is required"),
      phone: Yup.string().required("Phone is required").min(8, "Enter a valid number"),
      fleetSize: Yup.string().required("Select fleet size"),
    }),
    onSubmit: async (_values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      try {
        await new Promise((r) => setTimeout(r, 500));
        toast.success("Request received. Our team will contact you to schedule a session.");
        resetForm();
        setExtraNote("");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const onFleet = (e: SelectChangeEvent<string>) => {
    void formik.setFieldValue("fleetSize", e.target.value);
  };

  return (
    <Box>
      <PublicPageHero
        overline="Demo"
        title="Book a guided walkthrough"
        subtitle="Share a few details and we will schedule a 30–45 minute session with product specialists — tailored to your fleet and regions."
      />
      <Container maxWidth="sm" sx={{ py: 4, pb: 8 }}>
        <Paper
          component="form"
          onSubmit={formik.handleSubmit}
          variant="outlined"
          noValidate
          elevation={0}
          sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 2, boxShadow: (t) => t.shadows[1] }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                name="companyName"
                label="Company name"
                fullWidth
                value={formik.values.companyName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.companyName && Boolean(formik.errors.companyName)}
                helperText={formik.touched.companyName && formik.errors.companyName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                name="email"
                label="Work email"
                type="email"
                fullWidth
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                name="phone"
                label="Phone"
                fullWidth
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth error={formik.touched.fleetSize && Boolean(formik.errors.fleetSize)}>
                <InputLabel id="fleet-size-label">Fleet size</InputLabel>
                <Select
                  labelId="fleet-size-label"
                  name="fleetSize"
                  value={formik.values.fleetSize}
                  label="Fleet size"
                  onChange={onFleet}
                  onBlur={formik.handleBlur}
                >
                  {fleetSizes.map((o) => (
                    <MenuItem key={o.value} value={o.value}>
                      {o.label}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.fleetSize && formik.errors.fleetSize && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                    {formik.errors.fleetSize}
                  </Typography>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Notes (optional)"
                fullWidth
                multiline
                minRows={3}
                value={extraNote}
                onChange={(e) => setExtraNote(e.target.value)}
                placeholder="Regions, integrations, or compliance needs…"
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={formik.isSubmitting}
                sx={{ textTransform: "none", fontWeight: 700, bgcolor: VTS_BRAND, "&:hover": { bgcolor: VTS_BRAND_HOVER } }}
              >
                {formik.isSubmitting ? "Submitting…" : "Submit & schedule my demo"}
              </Button>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Prefer to email directly?{" "}
                <Typography component="span" color="primary" fontWeight={600}>
                  sales@example.com
                </Typography>
                {" or "}
                <Button component={RouterLink} to="/contact" size="small" sx={{ textTransform: "none" }}>
                  contact form
                </Button>
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default DemoPage;
