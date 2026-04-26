import { Box, Button, Container, List, ListItem, ListItemIcon, ListItemText, Paper, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Grid from "@mui/material/Grid";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DescriptionIcon from "@mui/icons-material/Description";
import DirectionsCarFilledIcon from "@mui/icons-material/DirectionsCarFilled";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PublicPageHero from "../../components/public/PublicPageHero";
import { VTS_BRAND, VTS_BRAND_HOVER } from "../../components/public/publicBrand";
import { BRAND } from "../../config/brand";

const sections = [
  {
    title: "Live tracking",
    icon: <GpsFixedIcon fontSize="large" color="primary" />,
    lead: "See the entire fleet in one place with near real-time positions, breadcrumb history, and map layers tuned for field operations.",
    points: [
      "Multi-vehicle follow and last-known good positions",
      "Filter by depot, team, and vehicle class",
      "Playback to investigate incidents and customer disputes",
    ],
  },
  {
    title: "Intelligent alerts",
    icon: <WarningAmberIcon fontSize="large" color="primary" />,
    lead: `Stop reacting late — ${BRAND.name} rules watch speed, idling, route deviation, and custom thresholds so the right people get paged in seconds.`,
    points: [
      "Email, SMS, and in-app digests (plan-dependent)",
      "Per-role routing so on-call and managers stay in sync",
      "Audit trail for every exception",
    ],
  },
  {
    title: "Reports & compliance",
    icon: <DescriptionIcon fontSize="large" color="primary" />,
    lead: "Operational and executive-ready reporting without exporting to fragile spreadsheets. Schedule exports to stakeholders automatically.",
    points: [
      "Fuel, utilization, and stop-time summaries",
      "Tenant-branded report headers where enabled",
      "Long-term retention for investigations",
    ],
  },
  {
    title: "Fleet management",
    icon: <DirectionsCarFilledIcon fontSize="large" color="primary" />,
    lead: "Master data for assets, maintenance notes, and assignments stays aligned with live telemetry so finance and operations agree.",
    points: [
      "Vehicle and driver associations",
      "Master data with guardrails for imports",
      "Handheld and IoT extensibility in higher tiers",
    ],
  },
  {
    title: "Multi-tenant SaaS",
    icon: <CloudDoneIcon fontSize="large" color="primary" />,
    lead: "Built for service providers: isolate customers, resell the same stack, and scale entitlements with subscription-ready packaging.",
    points: [
      "Per-tenant theming and policy boundaries",
      "Usage-oriented packaging for your growth or enterprise line",
      "API-first to plug into your CRM and billing",
    ],
  },
];

const FeaturesPage = () => (
  <Box>
    <PublicPageHero
      overline="Product"
      title="Everything a modern fleet needs"
      subtitle={`${BRAND.name} is designed as a full-stack operational hub — from the first device ping to board-level reporting.`}
    />
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 5 } }}>
      <Stack spacing={4}>
        {sections.map((sec) => (
          <Grid container spacing={3} key={sec.title} alignItems="stretch">
            <Grid item xs={12} md={4}>
              <Paper
                variant="outlined"
                sx={{
                  p: 3,
                  height: "100%",
                  borderRadius: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  transition: "box-shadow 0.2s ease, border-color 0.2s ease, transform 0.2s ease",
                  "&:hover": {
                    boxShadow: (th) => th.shadows[3],
                    borderColor: "primary.main",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>{sec.icon}</Box>
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  {sec.title}
                </Typography>
                <Typography color="text.secondary" variant="body1">
                  {sec.lead}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={8}>
              <List dense disablePadding>
                {sec.points.map((pt) => (
                  <ListItem key={pt} alignItems="flex-start" sx={{ py: 1, px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36, mt: 0.3 }}>
                      <CheckCircleIcon color="primary" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primaryTypographyProps={{ variant: "body1" }} primary={pt} />
                  </ListItem>
                ))}
              </List>
            </Grid>
          </Grid>
        ))}
      </Stack>
      <Box sx={{ mt: 6, p: 4, textAlign: "center", borderRadius: 2, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}>
        <Typography variant="h6" fontWeight={800} gutterBottom>
          See packages and add-ons
        </Typography>
        <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
          Compare plans on the pricing page, or talk to us about a tailored enterprise rollout.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
          <Button
            component={RouterLink}
            to="/pricing"
            variant="contained"
            size="large"
            sx={{ textTransform: "none", fontWeight: 700, bgcolor: VTS_BRAND, "&:hover": { bgcolor: VTS_BRAND_HOVER } }}
          >
            View pricing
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
              "&:hover": { borderColor: VTS_BRAND_HOVER, color: VTS_BRAND_HOVER, bgcolor: "action.hover" },
            }}
          >
            Book a demo
          </Button>
        </Stack>
      </Box>
    </Container>
  </Box>
);

export default FeaturesPage;
