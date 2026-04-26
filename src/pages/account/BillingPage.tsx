import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { getApiErrorMessage } from "../../api/errorMessage";
import {
  createCheckoutSession,
  getCompanyById,
  getOwnerCompanyIdFromAccessToken,
} from "../../api/saasBusiness";

const planOptions = [
  { code: "PRO_MONTHLY", label: "Professional Monthly", amount: 49 },
  { code: "PRO_YEARLY", label: "Professional Yearly", amount: 499 },
  { code: "ENTERPRISE_MONTHLY", label: "Enterprise Monthly", amount: 199 },
];

export default function BillingPage() {
  const token = useSelector((s: any) => s?.authSlice?.saasLoginToken?.accessToken) as string | undefined;
  const role = useSelector((s: any) => s?.authSlice?.saasLoginToken?.role) as string | undefined;

  const defaultCompanyId = useMemo(() => getOwnerCompanyIdFromAccessToken(token), [token]);
  const [companyId, setCompanyId] = useState(defaultCompanyId);
  const [planCode, setPlanCode] = useState("PRO_MONTHLY");
  const [provider, setProvider] = useState<"razorpay" | "stripe">("razorpay");
  const [currency, setCurrency] = useState("INR");
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<Record<string, any> | null>(null);
  const [latestInvoiceId, setLatestInvoiceId] = useState("");

  const selectedPlan = useMemo(
    () => planOptions.find((p) => p.code === planCode) ?? planOptions[0],
    [planCode]
  );

  const canFetch = Boolean(companyId?.trim());

  const onLoadCurrentPlan = async () => {
    if (!canFetch) {
      toast.error("Company ID is required");
      return;
    }
    try {
      setLoadingPlan(true);
      const row = await getCompanyById(companyId.trim());
      setCurrentPlan(row ?? null);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to load current plan"));
    } finally {
      setLoadingPlan(false);
    }
  };

  const onCheckout = async () => {
    if (!canFetch) {
      toast.error("Company ID is required");
      return;
    }
    try {
      setLoadingCheckout(true);
      const checkout = await createCheckoutSession({
        companyId: companyId.trim(),
        amount: selectedPlan.amount,
        currency,
        planCode,
        provider,
        initiatedBy: role || "tenant-admin",
      });
      const url = String(checkout?.checkoutUrl || "");
      setLatestInvoiceId(String(checkout?.invoiceId || ""));
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
      toast.success("Checkout session created");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to start checkout"));
    } finally {
      setLoadingCheckout(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      <Stack spacing={2}>
        <Typography variant="h4" fontWeight={700}>
          Billing
        </Typography>
        <Typography color="text.secondary">
          Manage current plan, initiate upgrades/downgrades, and run secure checkout.
        </Typography>

        <Card variant="outlined">
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Company ID"
                  fullWidth
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  helperText="Auto-filled from access token when available"
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Plan"
                  select
                  fullWidth
                  value={planCode}
                  onChange={(e) => setPlanCode(e.target.value)}
                >
                  {planOptions.map((p) => (
                    <MenuItem key={p.code} value={p.code}>
                      {p.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  label="Provider"
                  select
                  fullWidth
                  value={provider}
                  onChange={(e) => setProvider(e.target.value as "razorpay" | "stripe")}
                >
                  <MenuItem value="razorpay">Razorpay</MenuItem>
                  <MenuItem value="stripe">Stripe</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  label="Currency"
                  fullWidth
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value.toUpperCase())}
                />
              </Grid>
            </Grid>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
              <Button variant="outlined" onClick={onLoadCurrentPlan} disabled={loadingPlan}>
                {loadingPlan ? "Loading..." : "Load Current Plan"}
              </Button>
              <Button variant="contained" onClick={onCheckout} disabled={loadingCheckout}>
                {loadingCheckout ? "Creating Checkout..." : "Upgrade / Downgrade + Checkout"}
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Current Plan
                </Typography>
                {currentPlan ? (
                  <Stack spacing={0.75}>
                    <Typography>
                      <strong>Status:</strong> {String(currentPlan?.displayStatus || "N/A")}
                    </Typography>
                    <Typography>
                      <strong>Plan:</strong> {String(currentPlan?.subscription?.plan || "N/A")}
                    </Typography>
                    <Typography>
                      <strong>Start:</strong> {String(currentPlan?.fromDate || "N/A")}
                    </Typography>
                    <Typography>
                      <strong>End:</strong> {String(currentPlan?.toDate || "N/A")}
                    </Typography>
                  </Stack>
                ) : (
                  <Alert severity="info">Load a company to view the current plan.</Alert>
                )}
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Invoices
                </Typography>
                {latestInvoiceId ? (
                  <Typography>
                    Latest checkout invoice id: <strong>{latestInvoiceId}</strong>
                  </Typography>
                ) : (
                  <Alert severity="info">
                    Invoice details are created during checkout. Use checkout to generate a new invoice session.
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );
}
