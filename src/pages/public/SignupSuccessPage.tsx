import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Link as RouterLink, useLocation, useSearchParams } from "react-router-dom";
import { VTS_BRAND } from "../../components/public/publicBrand";

type SignupLocationState = {
  email?: string;
  username?: string;
  workspaceSlug?: string;
  companyCode?: string;
  temporaryPassword?: string;
} | null;

const SignupSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const st = (location.state as SignupLocationState) ?? null;

  const email = (st?.email || searchParams.get("email") || "").trim() || undefined;
  const username = (st?.username || searchParams.get("username") || "").trim() || undefined;
  const workspaceSlug = (st?.workspaceSlug || "").trim() || undefined;
  const companyCode = (st?.companyCode || "").trim() || undefined;
  const temporaryPassword = (st?.temporaryPassword || "").trim() || undefined;

  return (
    <Box sx={{ py: { xs: 6, sm: 10 } }}>
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          variant="outlined"
          sx={{ p: { xs: 3, sm: 4 }, borderRadius: 2, borderColor: "divider" }}
        >
          <Stack spacing={3} alignItems="center" textAlign="center">
            <CheckCircleOutlineIcon
              aria-hidden
              sx={{ fontSize: 64, color: "success.main" }}
            />
            <Typography variant="h4" fontWeight={700} component="h1">
              Your workspace is ready
            </Typography>
            <Typography color="text.secondary" component="p">
              We created your company workspace and an administrator account. Save the details below, then sign in
              on the login page. We also sent a welcome email with the same information.
            </Typography>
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
              }}
            >
              {workspaceSlug && (
                <>
                  <Typography component="dt" variant="caption" color="text.secondary" fontWeight={600}>
                    Workspace slug
                  </Typography>
                  <Typography component="dd" variant="body2" sx={{ m: 0, mb: 1.5, fontWeight: 600, wordBreak: "break-all" }}>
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
                  <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 600, fontFamily: "ui-monospace, monospace" }}>
                    {temporaryPassword}
                  </Typography>
                </>
              )}
            </Box>
            <Box component="ol" textAlign="left" sx={{ pl: 2, m: 0, width: "100%", color: "text.secondary" }}>
              <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                On the login page, enter the <strong>Workspace slug</strong> (or company code) if prompted, then
                <strong> Sign-in username</strong> (or the same <strong>admin email</strong> as your account) and
                your temporary password, then sign in to change the password.
              </Typography>
              <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                If the welcome email is delayed, you can use the values above without waiting.
              </Typography>
            </Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center" sx={{ pt: 1, width: "100%" }}>
              <Button
                component={RouterLink}
                to="/login"
                variant="contained"
                size="large"
                fullWidth
                sx={{ textTransform: "none", fontWeight: 600, bgcolor: VTS_BRAND, boxShadow: "none", maxWidth: 320 }}
              >
                Go to sign in
              </Button>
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
            </Stack>
            <Button component={RouterLink} to="/contact" size="small" color="inherit" sx={{ textTransform: "none" }}>
              Questions? Contact us
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignupSuccessPage;
