import React from "react";
import { Box, Container, Link, Stack, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Link as RouterLink } from "react-router-dom";
import { VTS_BRAND } from "./publicBrand";
import { BRAND } from "../../config/brand";
import trackNovaLogo from "../../assets/images/tracknova.jpg";

const footerLinkSx = {
  color: "text.secondary",
  fontSize: 14,
  fontWeight: 500,
  transition: "color 0.2s ease",
  "&:hover": { color: "primary.main" },
};

const PublicFooter = () => {
  const [logoLoadFailed, setLogoLoadFailed] = React.useState(false);

  return (
    <Box
    component="footer"
    sx={{
      mt: "auto",
      borderTop: "1px solid",
      borderColor: "divider",
      bgcolor: (t) => (t.palette.mode === "light" ? "#fafbfc" : t.palette.background.paper),
      py: { xs: 4, md: 5 },
    }}
  >
    <Container maxWidth="lg">
      <Grid container spacing={4} columnSpacing={{ md: 3 }}>
        <Grid item xs={12} md={4}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            {!logoLoadFailed ? (
              <Box
                component="img"
                src={trackNovaLogo}
                alt="TrackNova Logo"
                onError={() => setLogoLoadFailed(true)}
                sx={{ height: 34, width: "auto", objectFit: "contain" }}
              />
            ) : null}
            <Typography variant="h6" fontWeight={800} sx={{ color: VTS_BRAND, letterSpacing: "-0.02em" }}>
              {BRAND.name}
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320, lineHeight: 1.6 }}>
            {BRAND.tagline}
          </Typography>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Typography fontWeight={600} color="text.primary" gutterBottom>
            Product
          </Typography>
          <Stack spacing={1}>
            <Link component={RouterLink} to="/features" underline="hover" sx={footerLinkSx}>
              Features
            </Link>
            <Link component={RouterLink} to="/pricing" underline="hover" sx={footerLinkSx}>
              Pricing
            </Link>
            <Link component={RouterLink} to="/demo" underline="hover" sx={footerLinkSx}>
              Book a demo
            </Link>
          </Stack>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Typography fontWeight={600} color="text.primary" gutterBottom>
            Company
          </Typography>
          <Stack spacing={1}>
            <Link component={RouterLink} to="/about" underline="hover" sx={footerLinkSx}>
              About
            </Link>
            <Link component={RouterLink} to="/contact" underline="hover" sx={footerLinkSx}>
              Contact
            </Link>
            <Link component={RouterLink} to="/signup" underline="hover" sx={footerLinkSx}>
              Create company
            </Link>
          </Stack>
        </Grid>
        <Grid item xs={12} sm={4} md={2}>
          <Typography fontWeight={600} color="text.primary" gutterBottom>
            Account
          </Typography>
          <Stack spacing={1}>
            <Link component={RouterLink} to="/login" underline="hover" sx={footerLinkSx}>
              Log in
            </Link>
            <Link component={RouterLink} to="/forgot-password" underline="hover" sx={footerLinkSx}>
              Forgot password
            </Link>
          </Stack>
        </Grid>
        <Grid item xs={12} sm={12} md={2}>
          <Typography fontWeight={600} color="text.primary" gutterBottom>
            Contact
          </Typography>
          <Stack spacing={0.5}>
            <Link href={`mailto:${BRAND.supportEmail}`} underline="hover" color="text.secondary" variant="body2" sx={footerLinkSx}>
              {BRAND.supportEmail}
            </Link>
            <Link href="tel:+15550102000" underline="hover" color="text.secondary" variant="body2" sx={footerLinkSx}>
              +1 (555) 010-2000
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ pt: 0.5 }}>
              Global HQ (placeholder)
            </Typography>
          </Stack>
        </Grid>
      </Grid>
      <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </Typography>
      </Box>
    </Container>
    </Box>
  );
};

export default PublicFooter;
