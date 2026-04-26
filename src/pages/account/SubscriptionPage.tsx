import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "Free",
    period: "",
    description: "Core tracking and dashboard access for small teams.",
    features: [
      "Home dashboard & map widgets",
      "Standard email notifications",
      "Community support",
    ],
    highlighted: false,
  },
  {
    id: "pro",
    name: "Professional",
    price: "$49",
    period: "/ month",
    description: "Full fleet visibility, reports, and priority support.",
    features: [
      "Everything in Starter",
      "Advanced reports & exports",
      "Role-based access & audit",
      "SLA & priority support",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated infrastructure, compliance, and onboarding.",
    features: [
      "Everything in Professional",
      "SSO & custom integrations",
      "Dedicated success manager",
      "Custom data retention & SLAs",
    ],
    highlighted: false,
  },
];

export default function SubscriptionPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3 } }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          Plans & billing
        </Typography>
        <Typography color="text.secondary" variant="body1">
          Choose a plan that matches your fleet operations. You can change or cancel
          any time. Billing integration can be connected when your team is ready.
        </Typography>
      </Stack>

      <Grid container spacing={2} alignItems="stretch">
        {plans.map((plan) => (
          <Grid item xs={12} md={4} key={plan.id}>
            <Card
              elevation={plan.highlighted ? 4 : 1}
              sx={{
                height: "100%",
                position: "relative",
                border: (theme) =>
                  plan.highlighted
                    ? `2px solid ${theme.palette.primary.main}`
                    : `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
              }}
            >
              {plan.highlighted && (
                <Chip
                  label="Most popular"
                  color="primary"
                  size="small"
                  sx={{ position: "absolute", top: 12, right: 12 }}
                />
              )}
              <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", height: "100%" }}>
                <Typography variant="overline" color="text.secondary">
                  {plan.name}
                </Typography>
                <Stack direction="row" alignItems="baseline" spacing={0.5} sx={{ my: 1 }}>
                  <Typography variant="h4" component="span" fontWeight={700}>
                    {plan.price}
                  </Typography>
                  {plan.period ? (
                    <Typography variant="body2" color="text.secondary">
                      {plan.period}
                    </Typography>
                  ) : null}
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 44 }}>
                  {plan.description}
                </Typography>
                <List dense disablePadding sx={{ flexGrow: 1 }}>
                  {plan.features.map((f) => (
                    <ListItem key={f} disableGutters>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircleIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={f} primaryTypographyProps={{ variant: "body2" }} />
                    </ListItem>
                  ))}
                </List>
                <Box sx={{ mt: 2 }}>
                  <Button
                    fullWidth
                    variant={plan.highlighted ? "contained" : "outlined"}
                    onClick={() => navigate("/home")}
                  >
                    {plan.id === "enterprise" ? "Contact sales" : "Continue"}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
