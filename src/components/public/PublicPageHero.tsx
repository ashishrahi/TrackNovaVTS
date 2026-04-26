import { Box, Container, Typography, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";
import { PUBLIC_HERO_GRADIENT_SHORT, publicHeroY, publicHeroYBottom } from "./publicBrand";

type PublicPageHeroProps = {
  overline: string;
  title: string;
  subtitle: string;
  maxWidth?: "sm" | "md" | "lg";
  children?: ReactNode;
  /** Extra content below subtitle (e.g. trust row). */
  after?: ReactNode;
  sx?: SxProps<Theme>;
};

const PublicPageHero = ({
  overline,
  title,
  subtitle,
  maxWidth = "md",
  children,
  after,
  sx,
}: PublicPageHeroProps) => (
  <Box
    sx={[
      {
        pt: publicHeroY,
        pb: publicHeroYBottom,
        textAlign: "center",
        background: PUBLIC_HERO_GRADIENT_SHORT,
      },
      ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
    ]}
  >
    <Container maxWidth={maxWidth}>
      <Typography variant="overline" color="primary" fontWeight={800} letterSpacing={2} display="block">
        {overline}
      </Typography>
      <Typography
        component="h1"
        variant="h4"
        fontWeight={800}
        sx={{
          mt: 1,
          mb: 1,
          fontSize: { xs: "1.75rem", sm: "2rem", md: "2.25rem" },
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </Typography>
      <Typography color="text.secondary" variant="body1" sx={{ maxWidth: 640, mx: "auto" }}>
        {subtitle}
      </Typography>
      {after}
      {children}
    </Container>
  </Box>
);

export default PublicPageHero;
