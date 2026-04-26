import { Box, Container, Grid, Paper, Typography } from "@mui/material";
import PublicPageHero from "../../components/public/PublicPageHero";
import PublicCtaSection from "../../components/public/PublicCtaSection";
import { VTS_BRAND } from "../../components/public/publicBrand";
import { BRAND } from "../../config/brand";

const stats = [
  { value: "12+", label: "Years in fleet software" },
  { value: "50+", label: "Countries with deployments" },
  { value: "500K+", label: "Assets tracked to date" },
  { value: "99.9%", label: "Target platform availability" },
];

const AboutPage = () => (
  <Box>
    <PublicPageHero
      overline={`About ${BRAND.name}`}
      title="We built the platform we wanted as operators"
      subtitle={`${BRAND.name} started from real-world pain in dispatch, compliance, and cost control. Today, our teams partner with public and private fleets to ship measurable outcomes — not just maps on a wall.`}
    />

    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography component="h2" variant="h6" fontWeight={800} gutterBottom>
        Our story
      </Typography>
      <Typography color="text.secondary" variant="body1" paragraph>
        We spent years in the field alongside fleet managers, watching teams juggle phone calls, spreadsheets, and
        disconnected point tools. {BRAND.name} is the result: a unified telemetry and workflow layer that gives operations,
        safety, and finance a shared picture of the fleet in real time.
      </Typography>
      <Typography color="text.secondary" variant="body1" paragraph>
        We invest in reliability, data integrity, and security so you can trust the system when you are making
        high-stakes decisions at three in the morning.
      </Typography>
      <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, my: 3, borderLeft: 4, borderColor: "primary.main" }}>
        <Typography variant="h6" fontWeight={800} gutterBottom>
          Mission
        </Typography>
        <Typography color="text.secondary" variant="body1">
          To make every fleet movement visible, every exception actionable, and every report trustworthy — in a
          product your teams are proud to run on.
        </Typography>
      </Paper>
    </Container>

    <Box sx={{ bgcolor: "background.paper", borderTop: "1px solid", borderColor: "divider", py: 5 }}>
      <Container maxWidth="lg">
        <Typography component="h2" textAlign="center" variant="h6" fontWeight={800} gutterBottom>
          Why teams choose {BRAND.name}
        </Typography>
        <Grid container spacing={2} sx={{ mt: 0 }}>
          {stats.map((s) => (
            <Grid item xs={6} md={3} key={s.label}>
              <Box sx={{ textAlign: "center", py: 2 }}>
                <Typography variant="h4" fontWeight={800} color={VTS_BRAND}>
                  {s.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  {s.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>

    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography component="h2" variant="h6" fontWeight={800} gutterBottom>
        What &quot;good&quot; looks like
      </Typography>
      <Typography color="text.secondary" variant="body1" sx={{ mb: 0 }}>
        A successful {BRAND.name} deployment means fewer surprise breakdowns, faster response to service issues, and leadership
        that can back decisions with defensible data. We stay close from onboarding to expansion — and we are honest
        when another tool might fit better. Our reputation depends on the outcomes we help you create.
      </Typography>
    </Container>
    <PublicCtaSection
      title={`See how ${BRAND.name} fits your operation`}
      description="Walk through a tailored demo or start a trial workspace to validate workflows with your own data."
      primaryLabel="Book a demo"
      primaryTo="/demo"
      secondaryLabel="View pricing"
      secondaryTo="/pricing"
      tone="wash"
    />
  </Box>
);

export default AboutPage;
