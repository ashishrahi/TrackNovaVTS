import { useState } from "react";
import { Alert, Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from "@mui/material";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "../../api/errorMessage";
import { startImpersonation, stopImpersonation } from "../../api/saasBusiness";

export default function SuperAdminImpersonationPage() {
  const [companyId, setCompanyId] = useState("");
  const [targetUsername, setTargetUsername] = useState("admin");
  const [reason, setReason] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [activeInfo, setActiveInfo] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(false);

  const onStart = async () => {
    if (!companyId.trim()) {
      toast.error("Company ID is required");
      return;
    }
    try {
      setLoading(true);
      const data = await startImpersonation({
        companyId: companyId.trim(),
        targetUsername: targetUsername.trim() || "admin",
        reason: reason.trim(),
      });
      const sid = String(data?.sessionId || "");
      setSessionId(sid);
      setActiveInfo(data ?? null);
      toast.success("Impersonation started");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to start impersonation"));
    } finally {
      setLoading(false);
    }
  };

  const onStop = async () => {
    if (!sessionId.trim()) {
      toast.error("Session ID is required to stop impersonation");
      return;
    }
    try {
      setLoading(true);
      await stopImpersonation(sessionId.trim());
      setActiveInfo(null);
      toast.success("Impersonation stopped");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to stop impersonation"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      <Stack spacing={2}>
        <Typography variant="h4" fontWeight={700}>
          SuperAdmin Impersonation
        </Typography>
        <Typography color="text.secondary">
          Controlled start/stop for tenant impersonation sessions.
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
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Target Username"
                  fullWidth
                  value={targetUsername}
                  onChange={(e) => setTargetUsername(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Session ID (for stop)"
                  fullWidth
                  value={sessionId}
                  onChange={(e) => setSessionId(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Reason"
                  fullWidth
                  multiline
                  minRows={2}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </Grid>
            </Grid>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
              <Button variant="contained" onClick={onStart} disabled={loading}>
                Start Impersonation
              </Button>
              <Button variant="outlined" color="warning" onClick={onStop} disabled={loading}>
                Stop Impersonation
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {activeInfo ? (
          <Alert severity="success">
            Active session: {String(activeInfo?.sessionId || "")} | Target:{" "}
            {String(activeInfo?.impersonation?.targetUsername || "")}
          </Alert>
        ) : (
          <Alert severity="info">No active impersonation session in this UI state.</Alert>
        )}
      </Stack>
    </Box>
  );
}
