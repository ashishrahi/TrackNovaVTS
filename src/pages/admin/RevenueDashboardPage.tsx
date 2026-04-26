import { useMemo, useState } from "react";
import { Alert, Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "../../api/errorMessage";
import { getRevenueDashboard } from "../../api/saasBusiness";

export default function RevenueDashboardPage() {
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Record<string, any> | null>(null);

  const planBars = useMemo(() => {
    const rows = data?.byPlan || {};
    return Object.entries(rows).map(([k, v]) => ({ label: k, value: Number(v || 0) }));
  }, [data]);

  const gatewayPie = useMemo(() => {
    const rows = data?.byGateway || {};
    return Object.entries(rows).map(([k, v], idx) => ({ id: idx, label: k, value: Number(v || 0) }));
  }, [data]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const row = await getRevenueDashboard(days);
      setData(row ?? null);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to load revenue dashboard"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      <Stack spacing={2}>
        <Typography variant="h4" fontWeight={700}>
          Revenue Dashboard
        </Typography>
        <Typography color="text.secondary">
          Revenue KPIs and distribution by plan and payment gateway.
        </Typography>

        <Card variant="outlined">
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  label="Range (days)"
                  type="number"
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value || 30)))}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Button variant="contained" onClick={loadDashboard} disabled={loading} sx={{ height: "100%", minHeight: 56 }}>
                  {loading ? "Loading..." : "Refresh Revenue"}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {data ? (
          <>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary">MRR</Typography>
                    <Typography variant="h5" fontWeight={700}>
                      {Number(data?.mrr || 0).toLocaleString("en-IN")}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary">Paid Invoices</Typography>
                    <Typography variant="h5" fontWeight={700}>
                      {Number(data?.paidInvoices || 0)}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary">Avg Invoice Value</Typography>
                    <Typography variant="h5" fontWeight={700}>
                      {Number(data?.avgInvoiceValue || 0).toLocaleString("en-IN")}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Grid container spacing={2}>
              <Grid item xs={12} md={7}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6">Revenue by Plan</Typography>
                    <BarChart
                      height={320}
                      xAxis={[{ scaleType: "band", data: planBars.map((r) => r.label) }]}
                      series={[{ data: planBars.map((r) => r.value), label: "Revenue" }]}
                    />
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={5}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6">Revenue by Gateway</Typography>
                    <PieChart height={320} series={[{ data: gatewayPie }]} />
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </>
        ) : (
          <Alert severity="info">Load dashboard data to see revenue analytics.</Alert>
        )}
      </Stack>
    </Box>
  );
}
