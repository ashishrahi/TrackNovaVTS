import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Grid from "@mui/material/Grid";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import HubIcon from "@mui/icons-material/Hub";
import DashboardMockPreview from "../../components/public/DashboardMockPreview";
import FeatureCard from "../../components/public/FeatureCard";
import PublicCtaSection from "../../components/public/PublicCtaSection";
import { PUBLIC_HERO_GRADIENT, VTS_BRAND, VTS_BRAND_HOVER } from "../../components/public/publicBrand";
import { BRAND } from "../../config/brand";

const HomeLandingPage = () => (
  <Box>
    <Box
      sx={{
        background: PUBLIC_HERO_GRADIENT,
        pt: { xs: 6, md: 10 },
        pb: { xs: 6, md: 10 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: "2.25rem", sm: "2.75rem", md: "3.25rem" },
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
                color: "text.primary",
                mb: 2,
              }}
            >
              Fleet intelligence that keeps every vehicle accountable.
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 3, maxWidth: 480 }}>
              {BRAND.name} unifies live tracking, exception alerts, and operational reporting in a secure, multi-tenant
              platform built for growing fleets.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                component={RouterLink}
                to="/signup"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: VTS_BRAND,
                  "&:hover": { bgcolor: VTS_BRAND_HOVER, boxShadow: "0 4px 20px rgba(0, 26, 77, 0.18)" },
                  textTransform: "none",
                  fontWeight: 700,
                  px: 3,
                }}
              >
                Start free trial
              </Button>
              <Button
                component={RouterLink}
                to="/demo"
                variant="outlined"
                size="large"
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderColor: VTS_BRAND,
                  color: VTS_BRAND,
                  px: 3,
                  "&:hover": { borderColor: VTS_BRAND_HOVER, color: VTS_BRAND_HOVER, bgcolor: "action.hover" },
                }}
              >
                Book a demo
              </Button>
            </Stack>
            <Stack direction="row" spacing={3} sx={{ mt: 4 }}>
              {[
                { n: "10M+", t: "Events / day" },
                { n: "99.9%", t: "Uptime" },
                { n: "24/7", t: "Operations" },
              ].map((s) => (
                <Box key={s.t}>
                  <Typography fontWeight={800} color={VTS_BRAND}>
                    {s.n}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={600}>
                    {s.t}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={6} sx={{ display: "flex", justifyContent: "center" }}>
            <DashboardMockPreview />
          </Grid>
        </Grid>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
      <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 5 }}>
        <Typography variant="overline" color="primary" fontWeight={800} letterSpacing={2}>
          Why {BRAND.name}
        </Typography>
        <Typography component="h2" variant="h4" fontWeight={800} sx={{ mt: 1, mb: 2 }}>
          One platform. Full visibility. Faster decisions.
        </Typography>
        <Typography color="text.secondary" variant="body1">
          From dispatch to exception handling, your teams get a single source of truth with role-based access,
          historical playback, and export-ready reports — without stitching spreadsheets together.
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {[
          {
            icon: <GpsFixedIcon />,
            title: "Sub-second live tracking",
            description: "See vehicles, routes, and status updates with a map-first experience your ops team will actually use.",
          },
          {
            icon: <NotificationsActiveIcon />,
            title: "Proactive alerts",
            description: "Geo-fence, speed, and idle events trigger notifications before small issues become costly exceptions.",
          },
          {
            icon: <AnalyticsIcon />,
            title: "Report-ready insight",
            description: "Scheduled exports and on-demand views for compliance, cost control, and performance reviews.",
          },
          {
            icon: <HubIcon />,
            title: "Multi-tenant by design",
            description: "Isolate tenants, brand experiences, and entitlements with enterprise-grade data separation.",
          },
        ].map((f) => (
          <Grid item xs={12} sm={6} md={3} key={f.title}>
            <FeatureCard icon={f.icon} title={f.title} description={f.description} />
          </Grid>
        ))}
      </Grid>
    </Container>

    <PublicCtaSection
      title={`Ready to see ${BRAND.name} in your environment?`}
      description="Book a 30-minute walkthrough or spin up a trial workspace — our team will help you model your fleet and integrations."
      primaryLabel="Start free trial"
      primaryTo="/signup"
    />
  </Box>
);

export default HomeLandingPage;
