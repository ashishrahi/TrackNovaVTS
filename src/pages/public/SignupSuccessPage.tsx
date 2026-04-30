import { Box, Button, CircularProgress, Container, Link, Paper, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useEffect, useState } from "react";
import { Link as RouterLink, useLocation, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../utils/Url";
import { VTS_BRAND } from "../../components/public/publicBrand";
import { getTenantBaseHost } from "../../config/env";

type SignupLocationState = {
  email?: string;
  username?: string;
  workspaceSlug?: string;
  companyCode?: string;
  temporaryPassword?: string;
  redirectUrl?: string;
} | null;

export type SignupSuccessPageProps = {
  email?: string;
  username?: string;
  workspaceSlug?: string;
  companyCode?: string;
  temporaryPassword?: string;
  redirectUrl?: string;
};

/** Matches server {@link buildSignupRedirectUrl}: explicit URL from API, else `https://{slug}.{VITE_TENANT_BASE_HOST}`. */
function buildSignupWorkspaceTargetUrl(workspaceSlug?: string, redirectHint?: string): string | null {
  const ru = redirectHint?.trim();
  if (ru && /^https?:\/\//i.test(ru)) return ru;
  const slug = workspaceSlug?.trim();
  const host =
    import.meta.env.VITE_TENANT_BASE_HOST?.trim().toLowerCase() || getTenantBaseHost().trim().toLowerCase();
  if (!slug || !host) return null;
  return `https://${slug}.${host}`;
}

const POLL_MS = 2000;
const MAX_POLL_ATTEMPTS = 30;

const SignupSuccessPage = (props: SignupSuccessPageProps = {}) => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const st = (location.state as SignupLocationState) ?? null;

  const email = (props.email ?? st?.email ?? searchParams.get("email") ?? "").trim() || undefined;
  const username = (props.username ?? st?.username ?? searchParams.get("username") ?? "").trim() || undefined;
  const workspaceSlug =
    (props.workspaceSlug ?? st?.workspaceSlug ?? searchParams.get("workspaceSlug") ?? "").trim() || undefined;
  const companyCode = (props.companyCode ?? st?.companyCode ?? "").trim() || undefined;
  const temporaryPassword =
    (props.temporaryPassword ?? st?.temporaryPassword ?? "").trim() || undefined;
  const redirectUrl =
    (props.redirectUrl ?? st?.redirectUrl ?? searchParams.get("redirectUrl") ?? "").trim() || undefined;

  const workspaceTargetHref = buildSignupWorkspaceTargetUrl(workspaceSlug, redirectUrl);

  /** Poll whenever we have a slug; redirect URL may come from API hint or env-based fallback after status is ready. */
  const [pollingProvision, setPollingProvision] = useState(Boolean(workspaceSlug));
  const [provisionFailed, setProvisionFailed] = useState(false);

  useEffect(() => {
    const slug = workspaceSlug?.trim();
    if (!slug) {
      setPollingProvision(false);
      return;
    }

    setPollingProvision(true);

    let cancelled = false;
    let pollsCompleted = 0;
    let inFlight = false;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const stopPolling = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const expirePolling = () => {
      stopPolling();
      if (cancelled) return;
      setPollingProvision(false);
      setProvisionFailed(true);
      toast.error("Workspace provisioning is taking longer than expected. Please contact support.");
    };

    const checkStatus = async () => {
      if (cancelled || inFlight) return;
      if (pollsCompleted >= MAX_POLL_ATTEMPTS) {
        expirePolling();
        return;
      }

      pollsCompleted += 1;
      inFlight = true;
      try {
        const res = await api.get<{ success?: boolean; status?: string }>(
          `/v2/company/status/${encodeURIComponent(slug)}`,
        );

        if (cancelled) return;

        const status = res.data?.status;
        if (status === "ready") {
          stopPolling();
          const target = buildSignupWorkspaceTargetUrl(workspaceSlug, redirectUrl);
          if (cancelled) return;
          setPollingProvision(false);
          if (target) {
            window.location.href = target;
          } else {
            setProvisionFailed(true);
            toast.error("Workspace is ready but the URL could not be determined. Please contact support.");
          }
          return;
        }
        if (status === "failed") {
          stopPolling();
          if (cancelled) return;
          setPollingProvision(false);
          setProvisionFailed(true);
          toast.error("Workspace setup failed. Please contact support.");
          return;
        }

        /** pending or unknown status */
        if (pollsCompleted >= MAX_POLL_ATTEMPTS) expirePolling();
      } catch {
        if (cancelled) return;
        if (pollsCompleted >= MAX_POLL_ATTEMPTS) expirePolling();
      } finally {
        inFlight = false;
      }
    };

    void checkStatus();
    intervalId = window.setInterval(() => void checkStatus(), POLL_MS);

    return () => {
      cancelled = true;
      stopPolling();
    };
  }, [workspaceSlug, redirectUrl]);

  const openWorkspaceHref =
    !pollingProvision &&
    workspaceTargetHref &&
    !provisionFailed &&
    /^https?:\/\//i.test(workspaceTargetHref)
      ? workspaceTargetHref
      : undefined;

  const hasCredentialPreview = Boolean(workspaceSlug || companyCode || email || username || temporaryPassword);

  /** Block subdomain login until workers finish provisioning a new tenant from this slug. */
  const blockEarlySignIn = Boolean(
    workspaceSlug && workspaceTargetHref && pollingProvision && !provisionFailed,
  );

  const headingPrimary = pollingProvision ? "Setting up your workspace..." : provisionFailed ? "Setup needs attention" : "Your workspace is ready";
  const paragraphPrimary = pollingProvision
    ? "This usually takes a few seconds."
    : provisionFailed
      ? "We could not finish creating your tenant database and accounts. Save the credentials below if you see them and contact support — we will help you recover."
      : "We created your company workspace and an administrator account. Save the details below, then sign in on the login page. We also sent a welcome email with the same information.";

  const showPostSetupHints = !(pollingProvision || provisionFailed);

  return (
    <Box sx={{ py: { xs: 6, sm: 10 } }}>
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          variant="outlined"
          sx={{ p: { xs: 3, sm: 4 }, borderRadius: 2, borderColor: "divider" }}
        >
          <Stack spacing={3} alignItems="center" textAlign="center">
            {!pollingProvision && (
              <CheckCircleOutlineIcon
                aria-hidden
                sx={{
                  fontSize: 64,
                  color: provisionFailed ? "error.main" : "success.main",
                }}
              />
            )}
            {pollingProvision && <CircularProgress size={56} sx={{ color: VTS_BRAND }} aria-label="Provisioning" />}
            <Typography variant="h4" fontWeight={700} component="h1">
              {headingPrimary}
            </Typography>
            <Typography color="text.secondary" component="p">
              {paragraphPrimary}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: pollingProvision ? "block" : "none", maxWidth: 360 }}>
              We’ll open your workspace automatically when provisioning finishes.
            </Typography>
            {hasCredentialPreview ? (
              <Box
                component="dl"
                textAlign="left"
                sx={{
                  m: 0,
                  p: 2,
                  width: "100%",
                  borderRadius: 1,
                  bgcolor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                  opacity: pollingProvision ? 0.92 : 1,
                }}
              >
                  {workspaceSlug && (
                    <>
                      <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                        Workspace slug
                      </Typography>
                      <Typography
                        component="dd"
                        variant="body2"
                        sx={{ m: 0, mb: 1.5, fontWeight: 600, wordBreak: "break-all" }}
                      >
                        {workspaceSlug}
                      </Typography>
                    </>
                  )}
                  {companyCode && (
                    <>
                      <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                        Company code
                      </Typography>
                      <Typography component="dd" variant="body2" sx={{ m: 0, mb: 1.5, fontWeight: 600, fontFamily: "ui-monospace, monospace" }}>
                        {companyCode}
                      </Typography>
                    </>
                  )}
                  {email && (
                    <>
                      <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                        Account email
                      </Typography>
                      <Typography component="dd" variant="body2" sx={{ m: 0, mb: 1.5, wordBreak: "break-all" }}>
                        {email}
                      </Typography>
                    </>
                  )}
                  {username && (
                    <>
                      <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                        Sign-in username
                      </Typography>
                      <Typography component="dd" variant="body2" sx={{ m: 0, mb: 1.5, fontWeight: 600 }}>
                        {username}
                      </Typography>
                    </>
                  )}
                  {temporaryPassword && (
                    <>
                      <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                        Temporary password
                      </Typography>
                      <Typography
                        component="dd"
                        variant="body2"
                        sx={{ m: 0, fontWeight: 600, fontFamily: "ui-monospace, monospace" }}
                      >
                        {temporaryPassword}
                      </Typography>
                    </>
                  )}
                  {openWorkspaceHref && (
                    <>
                      <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                        Your workspace URL
                      </Typography>
                      <Typography component="dd" variant="body2" sx={{ m: 0, wordBreak: "break-all" }}>
                        <Link href={openWorkspaceHref} target="_blank" rel="noopener noreferrer" fontWeight={600}>
                          {openWorkspaceHref}
                        </Link>
                      </Typography>
                    </>
                  )}
              </Box>
            ) : null}
            {showPostSetupHints && (
              <Box component="ol" textAlign="left" sx={{ pl: 2, m: 0, width: "100%", color: "text.secondary" }}>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  On the login page, enter the <strong>Workspace slug</strong> (or company code) if prompted, then{" "}
                  <strong>Sign-in username</strong> (or the same <strong>admin email</strong> as your account) and
                  your temporary password, then sign in to change the password.
                </Typography>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  If the welcome email is delayed, you can use the values above without waiting.
                </Typography>
              </Box>
            )}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center" sx={{ pt: 1, width: "100%" }}>
              {openWorkspaceHref && (
                <Button
                  component="a"
                  href={openWorkspaceHref}
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    bgcolor: VTS_BRAND,
                    boxShadow: "none",
                    maxWidth: 320,
                  }}
                >
                  Open your workspace
                </Button>
              )}
              {!blockEarlySignIn && (
                <Button
                  component={RouterLink}
                  to="/login"
                  variant={openWorkspaceHref ? "outlined" : "contained"}
                  size="large"
                  fullWidth
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    ...(openWorkspaceHref ? {} : { bgcolor: VTS_BRAND, boxShadow: "none" }),
                    maxWidth: 320,
                  }}
                >
                  Go to sign in
                </Button>
              )}
              {!pollingProvision && (
                <Button
                  component={RouterLink}
                  to="/"
                  variant="outlined"
                  size="large"
                  fullWidth
                  sx={{ textTransform: "none", fontWeight: 600, maxWidth: 320 }}
                >
                  Back to home
                </Button>
              )}
            </Stack>
            {!pollingProvision && (
              <Button component={RouterLink} to="/contact" size="small" color="inherit" sx={{ textTransform: "none" }}>
                Questions? Contact us
              </Button>
            )}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignupSuccessPage;
