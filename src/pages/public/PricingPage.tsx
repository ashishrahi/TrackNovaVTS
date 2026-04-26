import { Box, Button, Chip, Container, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import RemoveIcon from "@mui/icons-material/Remove";
import PublicPageHero from "../../components/public/PublicPageHero";
import { VTS_BRAND, VTS_BRAND_HOVER } from "../../components/public/publicBrand";
import { BRAND } from "../../config/brand";

const plans = [
  {
    name: "Starter",
    price: "$199",
    period: "/ month",
    blurb: "For teams getting started with digital fleet visibility.",
    cta: "Start trial",
    to: "/signup",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$499",
    period: "/ month",
    blurb: "Most popular — advanced alerts, reporting, and SLAs.",
    cta: "Start trial",
    to: "/signup",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "Global deployments, custom integrations, and white-glove support.",
    cta: "Talk to sales",
    to: "/contact",
    highlight: false,
  },
] as const;

const rows: { name: string; s: boolean | string; g: boolean | string; e: boolean | string }[] = [
  { name: "Live map & real-time device positions", s: true, g: true, e: true },
  { name: "Geo-fence, speed, and idle alerts", s: true, g: true, e: true },
  { name: "Scheduled PDF / CSV reports", s: "Limited", g: "Full", e: "Full + custom" },
  { name: "SSO (SAML / OIDC)", s: false, g: "Add-on", e: true },
  { name: "Dedicated CSM & uptime SLA", s: false, g: "Optional", e: true },
  { name: "Multi-tenant hierarchy & entitlements", s: "Basic", g: "Advanced", e: "Unlimited" },
  { name: "API & webhook integrations", s: false, g: true, e: "Full" },
];

const cell = (v: boolean | string) => {
  if (v === true) {
    return <CheckIcon color="primary" fontSize="small" sx={{ display: "block", mx: "auto" }} />;
  }
  if (v === false) {
    return <RemoveIcon color="disabled" fontSize="small" sx={{ display: "block", mx: "auto" }} />;
  }
  return (
    <Typography variant="body2" color="text.secondary" textAlign="center" component="span" display="block">
      {v}
    </Typography>
  );
};

const PricingPage = () => (
  <Box>
    <PublicPageHero
      overline="Pricing"
      title="Plans that scale with your fleet"
      subtitle="Transparent tiers with room to grow. Every plan includes core tracking, user roles, and secure cloud hosting."
    />

    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {plans.map((p) => (
          <Grid item xs={12} md={4} key={p.name}>
            <Paper
              variant="outlined"
              sx={{
                p: 3,
                height: "100%",
                position: "relative",
                borderColor: p.highlight ? "primary.main" : "divider",
                borderWidth: p.highlight ? 2 : 1,
                boxShadow: p.highlight
                  ? "0 20px 48px rgba(0, 51, 128, 0.12)"
                  : (th) => th.shadows[1],
                transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: p.highlight
                    ? "0 24px 56px rgba(0, 51, 128, 0.16)"
                    : (th) => th.shadows[4],
                },
              }}
            >
              {p.highlight && (
                <Chip
                  label="Most popular"
                  size="small"
                  color="primary"
                  sx={{ position: "absolute", top: 16, right: 16, fontWeight: 700 }}
                />
              )}
              <Typography variant="h6" fontWeight={800}>
                {p.name}
              </Typography>
              <Box sx={{ my: 2 }}>
                <Typography component="span" variant="h3" fontWeight={800} color={VTS_BRAND}>
                  {p.price}
                </Typography>
                {p.period && (
                  <Typography component="span" color="text.secondary" variant="body1">
                    {p.period}
                  </Typography>
                )}
              </Box>
              <Typography color="text.secondary" variant="body2" sx={{ minHeight: 48, mb: 2 }}>
                {p.blurb}
              </Typography>
              <Button
                fullWidth
                component={RouterLink}
                to={p.to}
                variant={p.highlight ? "contained" : "outlined"}
                size="large"
                sx={
                  p.highlight
                    ? { textTransform: "none", fontWeight: 700, bgcolor: VTS_BRAND, "&:hover": { bgcolor: VTS_BRAND_HOVER } }
                    : {
                        textTransform: "none",
                        fontWeight: 700,
                        borderColor: VTS_BRAND,
                        color: VTS_BRAND,
                        "&:hover": { borderColor: VTS_BRAND_HOVER, color: VTS_BRAND_HOVER, bgcolor: "action.hover" },
                      }
                }
              >
                {p.cta}
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h6" fontWeight={800} gutterBottom>
        Feature comparison
      </Typography>
      <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2, mb: 4 }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "grey.50" }}>
              <TableCell>
                <Typography fontWeight={700}>Capability</Typography>
              </TableCell>
              {["Starter", "Growth", "Enterprise"].map((h) => (
                <TableCell key={h} align="center">
                  <Typography fontWeight={700}>{h}</Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.name} hover>
                <TableCell>{r.name}</TableCell>
                <TableCell align="center">{cell(r.s)}</TableCell>
                <TableCell align="center">{cell(r.g)}</TableCell>
                <TableCell align="center">{cell(r.e)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ textAlign: "center" }}>
        <Button
          component={RouterLink}
          to="/demo"
          variant="contained"
          size="large"
          sx={{ textTransform: "none", fontWeight: 700, bgcolor: VTS_BRAND, "&:hover": { bgcolor: VTS_BRAND_HOVER } }}
        >
          See {BRAND.name} in action
        </Button>
      </Box>
    </Container>
  </Box>
);

export default PricingPage;
