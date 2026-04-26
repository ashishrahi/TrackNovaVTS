import { Card, CardContent, Typography, Box } from "@mui/material";
import type { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  title: string;
  description: string;
};

const FeatureCard = ({ icon, title, description }: Props) => (
  <Card
    variant="outlined"
    sx={{
      height: "100%",
      borderRadius: 2,
      transition: "box-shadow 0.2s, border-color 0.2s",
      "&:hover": {
        boxShadow: "0 12px 40px rgba(15, 23, 42, 0.1)",
        borderColor: "primary.main",
      },
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: 2,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </CardContent>
  </Card>
);

export default FeatureCard;
