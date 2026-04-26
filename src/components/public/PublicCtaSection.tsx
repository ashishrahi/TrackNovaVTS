import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { PUBLIC_MUTED_WASH, VTS_BRAND, VTS_BRAND_HOVER } from "./publicBrand";

type PublicCtaSectionProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  tone?: "paper" | "wash";
};

const PublicCtaSection = ({
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel = "Book a demo",
  secondaryTo = "/demo",
  tone = "paper",
}: PublicCtaSectionProps) => (
  <Box
    sx={{
      mt: 0,
      borderTop: "1px solid",
      borderColor: "divider",
      py: { xs: 4, sm: 5, md: 6 },
      px: 0,
      background:
        tone === "paper"
          ? (t) => t.palette.background.paper
          : PUBLIC_MUTED_WASH,
    }}
  >
    <Container maxWidth="md" sx={{ textAlign: "center" }}>
      <Typography
        component="h2"
        variant="h5"
        fontWeight={800}
        sx={{ letterSpacing: "-0.02em", mb: 1.5, fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
        gutterBottom
      >
        {title}
      </Typography>
      <Typography color="text.secondary" variant="body1" sx={{ mb: 3, maxWidth: 560, mx: "auto" }}>
        {description}
      </Typography>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="center"
        alignItems="center"
      >
        <Button
          component={RouterLink}
          to={primaryTo}
          variant="contained"
          size="large"
          sx={{
            minWidth: { xs: "100%", sm: 200 },
            bgcolor: VTS_BRAND,
            "&:hover": { bgcolor: VTS_BRAND_HOVER },
            textTransform: "none",
            fontWeight: 700,
            px: 3,
          }}
        >
          {primaryLabel}
        </Button>
        <Button
          component={RouterLink}
          to={secondaryTo}
          variant="outlined"
          size="large"
          sx={{
            minWidth: { xs: "100%", sm: 200 },
            textTransform: "none",
            fontWeight: 700,
            borderColor: VTS_BRAND,
            color: VTS_BRAND,
            "&:hover": { borderColor: VTS_BRAND_HOVER, color: VTS_BRAND_HOVER, bgcolor: "action.hover" },
          }}
        >
          {secondaryLabel}
        </Button>
      </Stack>
    </Container>
  </Box>
);

export default PublicCtaSection;
