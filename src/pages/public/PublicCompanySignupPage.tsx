import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { getApiErrorMessage } from "../../api/errorMessage";
import api from "../../utils/Url";
import Loading from "../../components/Loading/Loading";
import { VTS_BRAND } from "../../components/public/publicBrand";
import { buildTrackNovaSignInUsername } from "../../utils/trackNovaSignInUsername";

const LOCATION_MAX = 100;

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0]!;
}

function todayIso(): string {
  return new Date().toISOString().split("T")[0]!;
}

const digitsOnly = (s: string) => s.replace(/\D/g, "");

/**
 * Public, lightweight self-serve signup. Submits the same `/v2/company/register` payload
 * the internal wizard uses, with server-compatible defaults (trial subscription, etc.).
 */
const PublicCompanySignupPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const trimmedLocation = (message: string) =>
    Yup.string()
      .transform((v) => (typeof v === "string" ? v.trim() : v))
      .min(1, message)
      .max(LOCATION_MAX, `Max ${LOCATION_MAX} characters`)
      .required(message);

  const validationSchema = Yup.object({
    companyName: Yup.string().min(3, t("text.companyNameRequired")).required(t("text.companyNameRequired")),
    workEmail: Yup.string().email().required(t("text.companyEmailRequired")),
    companyPhone: Yup.string()
      .matches(/^[0-9]{10}$/, t("text.phoneNameRequired") || "Enter a 10-digit phone")
      .required(t("text.phoneNameRequired")),
    contactName: Yup.string().required("Enter a contact name").min(2, "Name is too short"),
    companyAddress: Yup.string().required(t("text.addressRequired")),
    pincode: Yup.string()
      .length(6, "Pincode must be 6 digits")
      .matches(/^[0-9]{6}$/)
      .required(t("text.pincodeRequired") || "Pincode required"),
    city: trimmedLocation(t("text.cityRequired")),
    state: trimmedLocation(t("text.stateRequired")),
    country: trimmedLocation(t("text.countryRequired")),
  });

  const formik = useFormik({
    initialValues: {
      companyName: "",
      workEmail: "",
      companyPhone: "",
      contactName: "",
      companyAddress: "",
      pincode: "",
      city: "",
      state: "",
      country: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      const phone = digitsOnly(values.companyPhone);
      if (phone.length !== 10) {
        toast.error("Phone must be 10 digits");
        setLoading(false);
        return;
      }
      const fromDate = todayIso();
      const toDate = addDaysIso(30);
      const country = values.country.trim();
      const state = values.state.trim();
      const city = values.city.trim();
      const body = {
        companyName: values.companyName.trim(),
        industryType: "Other",
        fleetSize: 1,
        companyPhone: phone,
        companyEmail: values.workEmail.trim().toLowerCase(),
        companyAddress: values.companyAddress.trim(),
        pincode: values.pincode,
        city,
        state,
        country,
        admin: {
          name: values.contactName.trim(),
          email: values.workEmail.trim().toLowerCase(),
          phone: phone,
          role: "Admin" as const,
        },
        subscription: {
          plan: "Basic" as const,
          fromDate,
          toDate,
          status: "Pending" as const,
        },
        database: {
          backupEnabled: "Inactive" as const,
        },
      };
      try {
        const response = await api.post("/v2/company/register", body);
        if (response?.data?.isSuccess) {
          toast.success(response.data.message);
          const data = response.data?.data as
            | {
                username?: string;
                signInUsername?: string;
                workspaceSlug?: string;
                companyCode?: string;
                temporaryPassword?: string;
                redirectUrl?: string;
              }
            | undefined;
          /** Workspace URL resolved after signup; provisioning status is polled on the success screen. */
          const fallbackUser = buildTrackNovaSignInUsername(values.contactName.trim(), phone) || "";
          const signInUsername = data?.username ?? data?.signInUsername ?? fallbackUser;
          navigate("/signup-success", {
            state: {
              email: values.workEmail.trim().toLowerCase(),
              username: signInUsername,
              workspaceSlug: data?.workspaceSlug,
              companyCode: data?.companyCode,
              temporaryPassword: data?.temporaryPassword,
              redirectUrl: data?.redirectUrl,
            },
            replace: true,
          });
        }
      } catch (e: unknown) {
        toast.error(getApiErrorMessage(e, "Try again"));
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Box sx={{ py: { xs: 3, sm: 5 }, mb: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" fontWeight={700} textAlign="center" sx={{ mb: 1 }}>
          Request a workspace
        </Typography>
        <Typography color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
          Tell us about your organization. An administrator will review your request before the workspace is
          activated.
        </Typography>

        <Card variant="outlined" sx={{ borderColor: "divider" }}>
          <CardContent>
            <form
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                formik.handleSubmit();
              }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    size="small"
                    id="companyName"
                    name="companyName"
                    autoComplete="organization"
                    label={t("text.companyName")}
                    value={formik.values.companyName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.companyName && formik.errors.companyName)}
                    helperText={formik.touched.companyName && formik.errors.companyName}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    id="workEmail"
                    name="workEmail"
                    type="email"
                    autoComplete="email"
                    label="Work email"
                    value={formik.values.workEmail}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.workEmail && formik.errors.workEmail)}
                    helperText={formik.touched.workEmail && formik.errors.workEmail}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    id="companyPhone"
                    name="companyPhone"
                    inputProps={{ maxLength: 10, inputMode: "numeric" as const }}
                    autoComplete="tel"
                    label={t("text.companyPhone")}
                    value={formik.values.companyPhone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.companyPhone && formik.errors.companyPhone)}
                    helperText={formik.touched.companyPhone && formik.errors.companyPhone}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    size="small"
                    id="contactName"
                    name="contactName"
                    autoComplete="name"
                    label="Primary contact name"
                    value={formik.values.contactName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.contactName && formik.errors.contactName)}
                    helperText={formik.touched.contactName && formik.errors.contactName}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    size="small"
                    id="companyAddress"
                    name="companyAddress"
                    multiline
                    minRows={2}
                    autoComplete="street-address"
                    label={t("text.companyAddress")}
                    value={formik.values.companyAddress}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.companyAddress && formik.errors.companyAddress)}
                    helperText={formik.touched.companyAddress && formik.errors.companyAddress}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    id="pincode"
                    name="pincode"
                    inputProps={{ maxLength: 6, inputMode: "numeric" as const }}
                    autoComplete="postal-code"
                    label="PIN code"
                    placeholder="6-digit PIN"
                    value={formik.values.pincode}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.pincode && formik.errors.pincode)}
                    helperText={formik.touched.pincode && formik.errors.pincode}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    id="country"
                    name="country"
                    inputProps={{ maxLength: LOCATION_MAX }}
                    autoComplete="off"
                    label={t("text.country")}
                    placeholder="e.g. India"
                    value={formik.values.country}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.country && formik.errors.country)}
                    helperText={formik.touched.country && formik.errors.country}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    id="state"
                    name="state"
                    inputProps={{ maxLength: LOCATION_MAX }}
                    autoComplete="off"
                    label={t("text.state")}
                    placeholder="e.g. Uttar Pradesh"
                    value={formik.values.state}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.state && formik.errors.state)}
                    helperText={formik.touched.state && formik.errors.state}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    size="small"
                    id="city"
                    name="city"
                    inputProps={{ maxLength: LOCATION_MAX }}
                    autoComplete="off"
                    label={t("text.city")}
                    placeholder="e.g. Kanpur"
                    value={formik.values.city}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.city && formik.errors.city)}
                    helperText={formik.touched.city && formik.errors.city}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading}
                    sx={{ textTransform: "none", fontWeight: 600, bgcolor: VTS_BRAND, boxShadow: "none" }}
                  >
                    Submit request
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} display="flex" alignItems="center" justifyContent={{ xs: "flex-start", sm: "flex-end" }}>
                  <Typography variant="body2" color="text.secondary">
                    Already have access?{" "}
                    <Link component={RouterLink} to="/login" fontWeight={600}>
                      Sign in
                    </Link>
                  </Typography>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Container>
      {loading && <Loading />}
    </Box>
  );
};

export default PublicCompanySignupPage;
