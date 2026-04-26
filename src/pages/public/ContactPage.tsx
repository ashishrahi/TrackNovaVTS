import { Box, Button, Container, Paper, TextField, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import PublicPageHero from "../../components/public/PublicPageHero";
import { VTS_BRAND, VTS_BRAND_HOVER } from "../../components/public/publicBrand";
import { Link as RouterLink } from "react-router-dom";

const ContactPage = () => {
  const formik = useFormik({
    initialValues: { name: "", email: "", company: "", message: "" },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Valid email required").required("Email is required"),
      company: Yup.string(),
      message: Yup.string().required("Please add a short message").min(10, "Add a few more details"),
    }),
    onSubmit: async (_v, { resetForm, setSubmitting }) => {
      setSubmitting(true);
      try {
        await new Promise((r) => setTimeout(r, 400));
        toast.success("Thanks — our team will reach out shortly.");
        resetForm();
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Box>
      <PublicPageHero
        overline="Contact"
        title="Let's talk about your fleet"
        subtitle="Send a message and we will respond within one business day. For urgent matters, use the phone line below."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 5 } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <PaperLight />
            <Typography variant="h6" fontWeight={800} sx={{ mt: 3, mb: 1 }}>
              Sales
            </Typography>
            <Typography color="text.secondary" variant="body2" paragraph>
              Use the form for pricing, evaluation, and pilot planning. We will route you to the right specialist
              based on your region and fleet size.
            </Typography>
            <Button
              component={RouterLink}
              to="/demo"
              variant="outlined"
              fullWidth
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderColor: VTS_BRAND,
                color: VTS_BRAND,
                mt: 1,
                "&:hover": { borderColor: VTS_BRAND_HOVER, color: VTS_BRAND_HOVER, bgcolor: "action.hover" },
              }}
            >
              Prefer to book a demo?
            </Button>
          </Grid>
          <Grid item xs={12} md={7}>
            <Paper
              component="form"
              onSubmit={formik.handleSubmit}
              variant="outlined"
              noValidate
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 2,
                borderColor: "divider",
                boxShadow: (t) => t.shadows[1],
                bgcolor: "background.paper",
              }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    name="name"
                    label="Full name"
                    fullWidth
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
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
                    name="company"
                    label="Company (optional)"
                    fullWidth
                    value={formik.values.company}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="message"
                    label="How can we help?"
                    fullWidth
                    multiline
                    minRows={4}
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.message && Boolean(formik.errors.message)}
                    helperText={formik.touched.message && formik.errors.message}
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
                    {formik.isSubmitting ? "Sending…" : "Send message"}
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

const PaperLight = () => (
  <Box
    sx={{
      p: 2.5,
      borderRadius: 2,
      bgcolor: (t) => t.palette.grey[50],
      border: "1px solid",
      borderColor: "divider",
    }}
  >
    {[
      { label: "Email", v: "sales@example.com" },
      { label: "Phone", v: "+1 (555) 010-2000" },
      { label: "Address", v: "100 Fleet Operations Way, Suite 200 (placeholder)" },
    ].map((l) => (
      <Box key={l.label} sx={{ mb: 2, "&:last-of-type": { mb: 0 } }}>
        <Typography variant="caption" color="text.secondary" fontWeight={700} letterSpacing={0.5} textTransform="uppercase">
          {l.label}
        </Typography>
        <Typography variant="body1" fontWeight={600}>
          {l.v}
        </Typography>
      </Box>
    ))}
  </Box>
);

export default ContactPage;
