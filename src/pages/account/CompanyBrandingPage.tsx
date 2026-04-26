import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { getApiErrorMessage } from "../../api/errorMessage";
import { BrandLogoOrInitial } from "../../components/common/BrandLogoOrInitial";
import RoleRoute from "../../components/protected-routes/RoleRoute";
import { useAppBranding } from "../../hooks/useAppBranding";
import { setTenantBranding } from "../../redux/features/tenantBrandingSlice";
import { RootState } from "../../redux/store";
import api from "../../utils/Url";

const LOGO_MAX_BYTES = 800 * 1024;

const validationSchema = Yup.object({
  companyName: Yup.string()
    .trim()
    .min(3, "At least 3 characters")
    .max(100, "At most 100 characters")
    .required("Company name is required"),
  primaryColor: Yup.string()
    .trim()
    .test("hex", "Use a hex color like #2563EB or #0af", (v) => {
      if (v == null || v === "") return true;
      return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(v);
    }),
  supportEmail: Yup.string()
    .trim()
    .max(254)
    .test("email-or-empty", "Invalid email", (v) => {
      if (v == null || v === "") return true;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    }),
});

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Could not read file"));
    r.readAsDataURL(file);
  });
}

const CompanyBrandingPage = () => {
  const dispatch = useDispatch();
  const baseBranding = useAppBranding();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pendingLogoDataUrl, setPendingLogoDataUrl] = useState<string | null>(null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const pendingLogoRef = useRef<string | null>(null);
  const removeLogoRef = useRef(false);
  const defaultSupport = useSelector(
    (s: RootState) => s.tenantBranding.defaultSupportEmail
  );
  const [formSeed, setFormSeed] = useState({
    companyName: "",
    primaryColor: "",
    supportEmail: "",
  });
  const [supportHint, setSupportHint] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const { data: body } = await api.get<Record<string, unknown>>("/v2/tenant/branding");
        if (cancelled) return;
        if (body && (body as { isSuccess?: boolean }).isSuccess !== false) {
          const d = (body as { data?: Record<string, unknown> }).data ?? body;
          if (d && typeof d === "object") {
            const companyName =
              (typeof d.companyName === "string" && d.companyName) ||
              (typeof d.tenantName === "string" && d.tenantName) ||
              "";
            const primaryColor =
              typeof d.primaryColor === "string" && d.primaryColor.trim() ? d.primaryColor.trim() : "";
            const supportEmail =
              typeof d.supportEmail === "string" && d.supportEmail.trim()
                ? d.supportEmail.trim()
                : "";
            const def =
              typeof d.defaultSupportEmail === "string" && d.defaultSupportEmail.trim()
                ? d.defaultSupportEmail.trim()
                : null;
            setFormSeed({ companyName, primaryColor, supportEmail });
            setSupportHint(def);
          }
        }
      } catch (e) {
        if (!cancelled) toast.error(getApiErrorMessage(e, "Could not load branding"));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const formik = useFormik({
    initialValues: formSeed,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      setSaving(true);
      try {
        const payload: Record<string, unknown> = {
          companyName: values.companyName.trim(),
        };
        if (values.primaryColor.trim()) {
          payload.primaryColor = values.primaryColor.trim();
        } else {
          payload.primaryColor = "";
        }
        if (values.supportEmail.trim()) {
          payload.supportEmail = values.supportEmail.trim().toLowerCase();
        } else {
          payload.supportEmail = "";
        }
        if (pendingLogoRef.current) {
          payload.logoDataUrl = pendingLogoRef.current;
        }
        if (removeLogoRef.current) {
          payload.clearLogo = true;
        }
        const { data: res } = await api.patch<{
          isSuccess?: boolean;
          data?: {
            companyName?: string;
            logoUrl?: string | null;
            primaryColor?: string | null;
            supportEmail?: string | null;
            defaultSupportEmail?: string | null;
          };
        }>("/v2/tenant/branding", payload);
        if (res && (res as { isSuccess?: boolean }).isSuccess === false) {
          toast.error((res as { message?: string }).message || "Update failed");
          return;
        }
        const d = (res as { data?: object }).data;
        if (d && typeof d === "object") {
          const td = d as {
            companyName?: string;
            logoUrl?: string | null;
            primaryColor?: string | null;
            supportEmail?: string | null;
            defaultSupportEmail?: string | null;
          };
          dispatch(
            setTenantBranding({
              companyName: td.companyName ?? values.companyName.trim(),
              logoUrl: typeof td.logoUrl === "string" && td.logoUrl ? td.logoUrl : null,
              primaryColor: td.primaryColor && String(td.primaryColor).trim() ? td.primaryColor : null,
              supportEmail: td.supportEmail && String(td.supportEmail).trim() ? td.supportEmail : null,
              defaultSupportEmail:
                td.defaultSupportEmail && String(td.defaultSupportEmail).trim()
                  ? td.defaultSupportEmail
                  : null,
            })
          );
          if (td.primaryColor && String(td.primaryColor).trim()) {
            document.documentElement.style.setProperty("--tenant-primary", String(td.primaryColor).trim());
          } else {
            document.documentElement.style.removeProperty("--tenant-primary");
          }
        }
        setPendingLogoDataUrl(null);
        pendingLogoRef.current = null;
        setRemoveLogo(false);
        removeLogoRef.current = false;
        toast.success("Branding saved");
      } catch (e) {
        toast.error(getApiErrorMessage(e, "Could not save"));
      } finally {
        setSaving(false);
      }
    },
  });

  const previewName = formik.values.companyName.trim() || baseBranding.companyName || "Your company";
  const effectivePreviewLogo =
    pendingLogoDataUrl && !removeLogo
      ? pendingLogoDataUrl
      : !removeLogo
        ? baseBranding.logoSrc
        : null;
  const previewColor = (() => {
    const t = formik.values.primaryColor.trim();
    if (t) return t;
    if (baseBranding.primaryColor) return baseBranding.primaryColor;
    return "#0a4a9e";
  })();
  const supportPreview =
    formik.values.supportEmail.trim() || supportHint || defaultSupport || "support@example.com";

  const onPickLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (f.size > LOGO_MAX_BYTES) {
      toast.error("Image is too large; use a file under 800KB");
      return;
    }
    try {
      setRemoveLogo(false);
      removeLogoRef.current = false;
      const dataUrl = await fileToDataUrl(f);
      setPendingLogoDataUrl(dataUrl);
      pendingLogoRef.current = dataUrl;
    } catch {
      toast.error("Could not read the image");
    }
  };

  if (loading) {
    return (
      <Box sx={{ py: 2 }}>
        <Typography color="text.secondary">Loading…</Typography>
      </Box>
    );
  }

  return (
    <RoleRoute allowedRoles={["Admin"]}>
      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Company branding
        </Typography>
        <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
          Customize how your workspace name, logo, and colors appear in the app. The logo is optional — if you
          do not upload one, a letter avatar is used.
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Stack component="form" spacing={2} onSubmit={formik.handleSubmit} noValidate>
                  <TextField
                    name="companyName"
                    label="Company name"
                    value={formik.values.companyName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.companyName && formik.errors.companyName)}
                    helperText={formik.touched.companyName && formik.errors.companyName}
                    fullWidth
                    required
                    size="small"
                  />
                  <TextField
                    name="primaryColor"
                    label="Primary color (hex)"
                    value={formik.values.primaryColor}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.primaryColor && formik.errors.primaryColor)}
                    helperText={
                      (formik.touched.primaryColor && formik.errors.primaryColor) || "e.g. #2563EB. Leave empty to clear."
                    }
                    fullWidth
                    size="small"
                    placeholder="#2563EB"
                  />
                  <TextField
                    name="supportEmail"
                    type="email"
                    label="Support email"
                    value={formik.values.supportEmail}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(formik.touched.supportEmail && formik.errors.supportEmail)}
                    helperText={
                      (formik.touched.supportEmail && formik.errors.supportEmail) ||
                      (supportHint || defaultSupport
                        ? `Leave empty to use workspace email (${supportHint || defaultSupport})`
                        : "Shown to users for help requests (optional).")
                    }
                    fullWidth
                    size="small"
                  />
                  <Box>
                    <Typography variant="body2" fontWeight={600} gutterBottom>
                      Logo
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={1} alignItems="center">
                      <Button variant="outlined" component="label" size="small">
                        Upload image
                        <input type="file" accept="image/*" hidden onChange={onPickLogo} />
                      </Button>
                      <Button
                        type="button"
                        variant="text"
                        size="small"
                        color="error"
                        onClick={() => {
                          setPendingLogoDataUrl(null);
                          pendingLogoRef.current = null;
                          setRemoveLogo(true);
                          removeLogoRef.current = true;
                        }}
                        disabled={!baseBranding.logoSrc && !pendingLogoDataUrl}
                      >
                        Remove logo
                      </Button>
                    </Stack>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                      PNG or JPEG recommended, max 800KB. You can set branding without a logo.
                    </Typography>
                  </Box>
                  <Button type="submit" variant="contained" disabled={saving} sx={{ alignSelf: "flex-start" }}>
                    {saving ? "Saving…" : "Save changes"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              Preview
            </Typography>
            <Card
              variant="outlined"
              sx={{
                borderColor: "divider",
                background: `linear-gradient(160deg, ${previewColor} 0%, #0d1117 100%)`,
                color: "#fff",
              }}
            >
              <CardContent>
                <Stack alignItems="center" spacing={2} sx={{ py: 1 }}>
                  <BrandLogoOrInitial
                    logoSrc={effectivePreviewLogo}
                    companyName={previewName}
                    isSuperAdmin={false}
                    accentColor={previewColor}
                    width={120}
                    height={72}
                  />
                  <Typography
                    fontWeight={700}
                    textAlign="center"
                    fontFamily="Work Sans, system-ui, sans-serif"
                    sx={{ fontSize: { xs: "1.1rem", sm: "1.5rem" } }}
                  >
                    {previewName}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }} component="a" href={`mailto:${supportPreview}`}>
                    {supportPreview}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </RoleRoute>
  );
};

export default CompanyBrandingPage;
