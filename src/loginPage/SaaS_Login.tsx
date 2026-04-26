import React, { useCallback, useEffect, useMemo, useState } from "react";
import BgImg1 from "./images/bgVTS.jpg";
import {
  Grid,
  TextField,
  Button,
  Box,
  CircularProgress,
  InputAdornment,
  IconButton,
  Link,
  Typography,
  Collapse,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/Url";
import defaultLogo from "../assets/images/tracknova.jpg";
import { Visibility, VisibilityOff, Business as BusinessIcon, ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { addAuthData, addSaaSLoginToken } from "../redux/features/authSlice";
import { getApiErrorMessage } from "../api/errorMessage";
import { BRAND, APP_TITLE } from "../config/brand";
import { getLastWorkspaceSlug, setLastWorkspaceSlug } from "../utils/workspaceStorage";
import { getWorkspaceHostInfo } from "../utils/workspaceHost";
import { accentFromWorkspaceSlug, isLikelyHexColor } from "../utils/tenantAccent";
import { getTenantDefaultLogoUrl } from "../config/env";
import { workspaceSlugifyInput } from "../utils/workspaceSlug";

const DEBOUNCE_MS = 450;

type WorkspaceBrandingData = {
  companyName: string;
  workspaceSlug: string;
  loginBranding: { logoUrl: string | null; primaryColor: string | null } | null;
};

const SaaS_Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [branding, setBranding] = useState<WorkspaceBrandingData | null>(null);
  const [brandingLoading, setBrandingLoading] = useState(false);
  const [showCompanyCode, setShowCompanyCode] = useState(false);
  const [slugDraft, setSlugDraft] = useState("");

  const hostInfo = useMemo(() => getWorkspaceHostInfo(), []);
  const { showWorkspaceField, hostWorkspaceSlug, mode, hostname: currentHost } = hostInfo;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = APP_TITLE;
  }, []);

  const defaultLogoSrc = getTenantDefaultLogoUrl() || defaultLogo;

  const validationSchema = useMemo(
    () =>
      Yup.object({
        companyCode: Yup.string().max(20).optional(),
        workspaceSlug: showWorkspaceField
          ? Yup.string()
              .trim()
              .required("Workspace slug is required")
              .max(128, "Workspace slug is too long")
          : Yup.string().max(128).optional(),
        username: Yup.string().required("Username or admin email is required"),
        password: Yup.string().required("Password is required"),
      }),
    [showWorkspaceField]
  );

  const formik = useFormik({
    initialValues: {
      companyCode: "",
      workspaceSlug: hostWorkspaceSlug || getLastWorkspaceSlug() || "",
      username: "",
      password: "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values, { setErrors }) => {
      setLoading(true);
      try {
        const { companyCode, workspaceSlug, ...rest } = values;
        const rawWorkspace = String(hostWorkspaceSlug || workspaceSlug).trim();
        const effectiveSlug = rawWorkspace ? workspaceSlugifyInput(rawWorkspace) : "";
        const signinBody: Record<string, string> = {
          ...rest,
          ...(String(companyCode).trim() !== "" ? { companyCode: String(companyCode).trim() } : {}),
          ...(effectiveSlug !== "" ? { workspaceSlug: effectiveSlug } : {}),
        };
        const res = await api.post("/v2/auth/signin", signinBody);
        const payload = res?.data;
        if (payload?.isSuccess && payload.data?.accessToken) {
          if (effectiveSlug) setLastWorkspaceSlug(effectiveSlug);
          const { accessToken, navigateTo, role, username } = payload.data;
          dispatch(
            addSaaSLoginToken({ accessToken, navigateTo, role, username })
          );
          if (navigateTo === "/home") {
            const loginDetails = {
              username: payload.data?.username,
              password: "dummy",
            };
            const legacy = await api.post("/v2/auth/tenant-login", loginDetails, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            const legacyRoot = legacy?.data;
            dispatch(
              addAuthData(legacyRoot?.data ?? legacyRoot)
            );
            navigate(navigateTo, { replace: true });
          } else {
            navigate(navigateTo, { replace: true });
          }
        } else {
          const msg = payload?.message || "Login failed";
          toast.error(msg);
          setErrors({ username: msg });
        }
      } catch (error: unknown) {
        const msg = getApiErrorMessage(error, "Login failed. Please try again.");
        setErrors({ username: msg });
      } finally {
        setLoading(false);
      }
    },
  });

  // Track typed workspace for dev/apex to debounce branding fetch
  useEffect(() => {
    if (!showWorkspaceField) return;
    setSlugDraft(formik.values.workspaceSlug);
  }, [formik.values.workspaceSlug, showWorkspaceField]);

  useEffect(() => {
    if (showWorkspaceField) return;
    if (!hostWorkspaceSlug) {
      setBranding(null);
      setBrandingLoading(false);
      return;
    }
    let cancel = false;
    (async () => {
      setBrandingLoading(true);
      try {
        const r = await api.get(`/v2/public/workspace/${encodeURIComponent(hostWorkspaceSlug)}`);
        const p = r?.data;
        if (cancel) return;
        if (p?.isSuccess && p.data) {
          setBranding(p.data);
        } else {
          setBranding(null);
        }
      } catch {
        if (!cancel) setBranding(null);
      } finally {
        if (!cancel) setBrandingLoading(false);
      }
    })();
    return () => {
      cancel = true;
    };
  }, [hostWorkspaceSlug, showWorkspaceField]);

  useEffect(() => {
    if (!showWorkspaceField) return;
    const trimmed = String(slugDraft).trim();
    if (trimmed.length < 2) {
      setBranding(null);
      setBrandingLoading(false);
      return;
    }
    const raw = workspaceSlugifyInput(trimmed);
    if (raw.length < 2) {
      setBranding(null);
      setBrandingLoading(false);
      return;
    }
    let cancel = false;
    const t = window.setTimeout(() => {
      void (async () => {
        if (cancel) return;
        setBrandingLoading(true);
        try {
          const r = await api.get(`/v2/public/workspace/${encodeURIComponent(raw)}`);
          const p = r?.data;
          if (cancel) return;
          if (p?.isSuccess && p.data) {
            setBranding(p.data);
          } else {
            setBranding(null);
          }
        } catch {
          if (!cancel) setBranding(null);
        } finally {
          if (!cancel) setBrandingLoading(false);
        }
      })();
    }, DEBOUNCE_MS);
    return () => {
      cancel = true;
      window.clearTimeout(t);
    };
  }, [showWorkspaceField, slugDraft]);

  const effectiveSlugForTheme = (hostWorkspaceSlug || formik.values.workspaceSlug || slugDraft).trim() || "default";

  const accent = useMemo(() => {
    if (branding?.loginBranding?.primaryColor && isLikelyHexColor(branding.loginBranding.primaryColor)) {
      return branding.loginBranding.primaryColor.trim();
    }
    return accentFromWorkspaceSlug(effectiveSlugForTheme);
  }, [branding, effectiveSlugForTheme]);

  const displayTitle = branding?.companyName || BRAND.name;
  const displaySubtitle =
    mode === "tenant" && hostWorkspaceSlug
      ? `Sign in to the ${hostWorkspaceSlug} workspace`
      : "Sign in to your workspace";

  const logoUrl =
    (branding?.loginBranding?.logoUrl && String(branding.loginBranding.logoUrl).trim()) || defaultLogoSrc;

  const handleForgotPassword = useCallback(() => {
    navigate("/forgot-password");
  }, [navigate]);

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    void formik.handleSubmit();
  };

  return (
    <>
      <Grid
        container
        sx={{
          justifyContent: "center",
          position: "relative",
          backgroundImage: `linear-gradient(135deg, ${alpha(accent, 0.2)} 0%, rgba(0, 0, 0, 0.78) 45%), url(${BgImg1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(ellipse 80% 50% at 100% 0%, ${alpha(accent, 0.25)}, transparent 55%)`,
          }}
        />
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            borderRadius: 2,
            p: { xs: 2.5, sm: 3.75 },
            width: "100%",
            maxWidth: 420,
            textAlign: "center",
            backgroundColor: "background.paper",
            boxShadow: (t) => t.shadows[8],
            border: "1px solid",
            borderColor: "divider",
            borderLeft: (t) => `4px solid ${accent}`,
            overflow: "hidden",
          }}
        >
          <Typography variant="body2" sx={{ mb: 1.5, textAlign: "right" }}>
            <Link component={RouterLink} to="/" color="primary" fontWeight={600} underline="hover">
              ← Back to website
            </Link>
          </Typography>

          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            sx={{ mb: 2, minHeight: 88 }}
          >
            {brandingLoading && !branding ? (
              <CircularProgress size={32} sx={{ color: accent }} />
            ) : (
              <img
                src={logoUrl}
                alt=""
                style={{
                  maxWidth: 200,
                  maxHeight: 80,
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.currentTarget.src = defaultLogo;
                }}
              />
            )}
          </Box>

          <Typography
            variant="h5"
            component="h1"
            sx={{ color: "text.primary", fontWeight: 800, mb: 0.5, letterSpacing: "-0.02em" }}
          >
            {displayTitle}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500 }}>
            {displaySubtitle}
          </Typography>
          {mode === "tenant" && currentHost && (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
              {currentHost}
            </Typography>
          )}

          <form onSubmit={formik.handleSubmit}>
            {showWorkspaceField && (
              <TextField
                id="workspaceSlug"
                name="workspaceSlug"
                type="text"
                variant="outlined"
                label="Workspace slug"
                placeholder="e.g. your-company or YourCompany"
                value={formik.values.workspaceSlug}
                onChange={formik.handleChange}
                onBlur={(e) => {
                  formik.handleBlur(e);
                  if (!showWorkspaceField) return;
                  const w = String(e.currentTarget.value).trim();
                  if (!w) return;
                  const next = workspaceSlugifyInput(w);
                  if (next !== w) {
                    void formik.setFieldValue("workspaceSlug", next);
                  }
                }}
                fullWidth
                sx={{ mb: 1.5 }}
                autoComplete="organization"
                error={formik.touched.workspaceSlug && Boolean(formik.errors.workspaceSlug)}
                helperText={formik.touched.workspaceSlug && formik.errors.workspaceSlug}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BusinessIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            <TextField
              id="username"
              name="username"
              type="text"
              variant="outlined"
              label="Username or admin email"
              placeholder="e.g. ashish8866 or you@company.com"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              sx={{ mb: 1.5 }}
              error={formik.touched.username && Boolean(formik.errors.username)}
              helperText={formik.touched.username && formik.errors.username}
            />

            <TextField
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              label="Password"
              placeholder="Password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              fullWidth
              sx={{ mb: 1 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" aria-label="toggle password">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />

            {showWorkspaceField && (
              <Box sx={{ textAlign: "left", mb: 1.5 }}>
                <Button
                  type="button"
                  size="small"
                  onClick={() => setShowCompanyCode(!showCompanyCode)}
                  endIcon={
                    <ExpandMoreIcon
                      sx={{ transform: showCompanyCode ? "rotate(180deg)" : "none", transition: "0.2s" }}
                    />
                  }
                  sx={{ textTransform: "none", color: "text.secondary", p: 0, minWidth: 0, fontSize: 13 }}
                >
                  Optional: sign in with company code
                </Button>
                <Collapse in={showCompanyCode}>
                  <TextField
                    id="companyCode"
                    name="companyCode"
                    type="text"
                    variant="outlined"
                    label="Company code"
                    placeholder="KANPUR1"
                    value={formik.values.companyCode}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    fullWidth
                    sx={{ mt: 1.5, mb: 0.5 }}
                    autoComplete="off"
                    inputProps={{ style: { textTransform: "uppercase" } }}
                  />
                </Collapse>
              </Box>
            )}

            <Typography
              variant="body2"
              sx={{
                textAlign: "right",
                color: "primary.main",
                textDecoration: "none",
                cursor: "pointer",
                mb: 1.5,
                fontWeight: 600,
                "&:hover": { color: "primary.dark" },
              }}
              onClick={handleForgotPassword}
              component="span"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleForgotPassword();
              }}
            >
              Forgot password?
            </Typography>

            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 1, mb: 1 }}>
                <CircularProgress size={28} sx={{ color: accent }} />
              </Box>
            ) : (
              <Button
                type="submit"
                variant="contained"
                onClick={handleButtonClick}
                fullWidth
                sx={{
                  py: 1.25,
                  mb: 1,
                  textTransform: "none",
                  fontWeight: 700,
                  bgcolor: accent,
                  boxShadow: (t) => `0 8px 20px ${alpha(accent, 0.35)}`,
                  "&:hover": { bgcolor: accent, filter: "brightness(0.92)" },
                }}
              >
                Log in
              </Button>
            )}

            {import.meta.env.DEV && (
              <Typography variant="caption" color="text.disabled" sx={{ display: "block", mt: 1 }}>
                Host: {currentHost} · {mode === "tenant" ? "tenant URL" : "workspace field"}
              </Typography>
            )}
          </form>
        </Box>
      </Grid>
    </>
  );
};

export default SaaS_Login;
