import { useMemo, useState } from "react";
import { Alert, Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "../../api/errorMessage";
import { getOwnerCompanyIdFromAccessToken, getUsageSeries } from "../../api/saasBusiness";

export default function UsageDashboardPage() {
  const token = useSelector((s: any) => s?.authSlice?.saasLoginToken?.accessToken) as string | undefined;
  const initialCompanyId = useMemo(() => getOwnerCompanyIdFromAccessToken(token), [token]);
  const [companyId, setCompanyId] = useState(initialCompanyId);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<any[]>([]);

  const labels = useMemo(
    () => rows.map((r) => new Date(r.metricDate).toLocaleDateString("en-IN", { month: "short", day: "numeric" })),
    [rows]
  );

  const loadData = async () => {
    if (!companyId.trim()) {
      toast.error("Company ID is required");
      return;
    }
    try {
      setLoading(true);
      const usage = await getUsageSeries(companyId.trim(), days);
      setRows(usage);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to load usage dashboard"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      <Stack spacing={2}>
        <Typography variant="h4" fontWeight={700}>
          Usage Dashboard
        </Typography>
        <Typography color="text.secondary">
          Daily usage trends for vehicles, users, API calls, and active devices.
        </Typography>

        <Card variant="outlined">
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={5}>
                <TextField
                  label="Company ID"
                  fullWidth
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  label="Range (days)"
                  type="number"
                  fullWidth
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value || 30)))}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Button variant="contained" onClick={loadData} disabled={loading} sx={{ height: "100%", minHeight: 56 }}>
                  {loading ? "Loading..." : "Refresh Usage"}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {!rows.length ? (
          <Alert severity="info">No usage data yet. Load data for a company and date range.</Alert>
        ) : (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6">Vehicles vs Users</Typography>
                  <LineChart
                    height={300}
                    xAxis={[{ scaleType: "point", data: labels }]}
                    series={[
                      { label: "Vehicles", data: rows.map((r) => Number(r.vehicles || 0)) },
                      { label: "Users", data: rows.map((r) => Number(r.users || 0)) },
                    ]}
                  />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6">API Calls vs Active Devices</Typography>
                  <LineChart
                    height={300}
                    xAxis={[{ scaleType: "point", data: labels }]}
                    series={[
                      { label: "API Calls", data: rows.map((r) => Number(r.apiCalls || 0)) },
                      { label: "Active Devices", data: rows.map((r) => Number(r.activeDevices || 0)) },
                    ]}
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Stack>
    </Box>
  );
}
