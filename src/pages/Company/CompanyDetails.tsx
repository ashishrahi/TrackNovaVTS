import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import ArrowBackSharpIcon from "@mui/icons-material/ArrowBackSharp";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GridColDef } from "@mui/x-data-grid";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { toast } from "react-toastify";
import api from "../../utils/Url";

type TabKey =
  | "overview"
  | "billing"
  | "users"
  | "usage"
  | "vehicles"
  | "audit";

const TAB_KEYS: TabKey[] = [
  "overview",
  "billing",
  "users",
  "usage",
  "vehicles",
  "audit",
];

function tabIndexFromParam(s: string | null): number {
  const i = TAB_KEYS.indexOf((s as TabKey) || "overview");
  return i >= 0 ? i : 0;
}

function statusColor(
  s: string
): "default" | "primary" | "secondary" | "success" | "warning" | "error" {
  if (s === "Active") return "success";
  if (s === "Pending") return "warning";
  if (s === "Suspended") return "error";
  if (s === "Trial Expired" || s === "Expired") return "secondary";
  return "default";
}

export default function CompanyDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [tab, setTab] = useState(tabIndexFromParam(tabParam));

  const [company, setCompany] = useState<any>(null);
  const [usage, setUsage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [usersState, setUsersState] = useState<{
    rows: any[];
    total: number;
    page: number;
    pageSize: number;
  }>({ rows: [], total: 0, page: 0, pageSize: 10 });
  const [vehState, setVehState] = useState<{
    rows: any[];
    total: number;
    page: number;
    pageSize: number;
  }>({ rows: [], total: 0, page: 0, pageSize: 10 });
  const [auditState, setAuditState] = useState<{
    rows: any[];
    total: number;
    page: number;
    pageSize: number;
  }>({ rows: [], total: 0, page: 0, pageSize: 10 });

  const loadCompany = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await api.get(`/v2/company/${id}`);
      setCompany(res.data?.data ?? null);
    } catch {
      toast.error("Failed to load company");
      setCompany(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadUsage = useCallback(async () => {
    if (!id) return;
    try {
      const res = await api.get(`/v2/company/${id}/usage`);
      setUsage(res.data?.data ?? null);
    } catch {
      setUsage(null);
    }
  }, [id]);

  useEffect(() => {
    void loadCompany();
  }, [loadCompany]);

  useEffect(() => {
    setTab(tabIndexFromParam(tabParam));
  }, [tabParam]);

  const handleTab = (_: React.SyntheticEvent, v: number) => {
    setTab(v);
    const key = TAB_KEYS[v] || "overview";
    setSearchParams({ tab: key }, { replace: true });
  };

  const loadUsers = useCallback(
    async (page: number, pageSize: number) => {
      if (!id) return;
      try {
        const res = await api.get(`/v2/company/${id}/tenant/users`, {
          params: { page: page + 1, pageSize, sortField: "EmpName", sortOrder: "asc" },
        });
        const rows = (res.data?.data ?? []).map((r: any, i: number) => ({
          ...r,
          id: r.Empid ?? `u-${page}-${i}`,
        }));
        setUsersState({
          rows,
          total: res.data?.totalCount ?? rows.length,
          page,
          pageSize,
        });
      } catch {
        toast.error("Failed to load users");
      }
    },
    [id]
  );

  const loadVehicles = useCallback(
    async (page: number, pageSize: number) => {
      if (!id) return;
      try {
        const res = await api.get(`/v2/company/${id}/tenant/vehicles`, {
          params: { page: page + 1, pageSize, sortField: "VehicleNo", sortOrder: "asc" },
        });
        const rows = (res.data?.data ?? []).map((r: any, i: number) => ({
          ...r,
          id: r.ItemMasterId ?? r.VehicleNo ?? `v-${page}-${i}`,
        }));
        setVehState({
          rows,
          total: res.data?.totalCount ?? rows.length,
          page,
          pageSize,
        });
      } catch {
        toast.error("Failed to load vehicles");
      }
    },
    [id]
  );

  const loadAudit = useCallback(
    async (page: number, pageSize: number) => {
      if (!id) return;
      try {
        const res = await api.get(`/v2/company/${id}/audit-logs`, {
          params: { page: page + 1, pageSize },
        });
        const rows = (res.data?.data ?? []).map((r: any, i: number) => ({
          ...r,
          id: r._id ?? `a-${page}-${i}`,
        }));
        setAuditState({
          rows,
          total: res.data?.totalCount ?? rows.length,
          page,
          pageSize,
        });
      } catch {
        toast.error("Failed to load audit log");
      }
    },
    [id]
  );

  useEffect(() => {
    if (tab === 3) void loadUsage();
  }, [tab, loadUsage]);

  useEffect(() => {
    if (tab === 2) void loadUsers(usersState.page, usersState.pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load on tab enter
  }, [tab]);

  useEffect(() => {
    if (tab === 4) void loadVehicles(vehState.page, vehState.pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  useEffect(() => {
    if (tab === 5) void loadAudit(auditState.page, auditState.pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const userCols: GridColDef[] = useMemo(
    () => [
      { field: "Empid", headerName: "ID", width: 90 },
      { field: "EmpName", headerName: t("text.empName", { defaultValue: "Name" }), flex: 1, minWidth: 160 },
      { field: "Email", headerName: t("text.email", { defaultValue: "Email" }), flex: 1, minWidth: 200 },
      { field: "EmpMobileNo", headerName: t("text.mobile", { defaultValue: "Mobile" }), width: 130 },
      { field: "EmpStatus", headerName: t("text.status", { defaultValue: "Status" }), width: 100 },
    ],
    [t]
  );

  const vehCols: GridColDef[] = useMemo(
    () => [
      { field: "VehicleNo", headerName: t("text.vehicleNo", { defaultValue: "Vehicle No" }), flex: 1, minWidth: 120 },
      { field: "ItemName", headerName: t("text.name", { defaultValue: "Name" }), flex: 1, minWidth: 140 },
      { field: "ZoneName", headerName: t("text.zone", { defaultValue: "Zone" }), width: 130 },
      { field: "devid", headerName: "Device", width: 120 },
    ],
    [t]
  );

  const auditCols: GridColDef[] = useMemo(
    () => [
      {
        field: "createdAt",
        headerName: t("text.date", { defaultValue: "When" }),
        width: 200,
        valueFormatter: (p) =>
          p.value ? new Date(p.value as string).toLocaleString() : "",
      },
      { field: "action", headerName: t("text.action", { defaultValue: "Action" }), width: 160 },
      {
        field: "performedBy",
        headerName: t("text.user", { defaultValue: "By" }),
        flex: 1,
        minWidth: 160,
        valueGetter: (p) =>
          (p.row as any)?.performedBy?.username ||
          (p.row as any)?.performedBy?.role ||
          "—",
      },
      {
        field: "details",
        headerName: t("text.details", { defaultValue: "Details" }),
        flex: 1,
        minWidth: 200,
        valueGetter: (p) => JSON.stringify((p.row as any)?.details ?? {}),
      },
    ],
    [t]
  );

  if (loading && !company) {
    return (
      <Box sx={{ p: 3, mt: 10 }}>
        <Typography>{t("text.loading", { defaultValue: "Loading…" })}</Typography>
      </Box>
    );
  }

  if (!company) {
    return (
      <Box sx={{ p: 3, mt: 10 }}>
        <Typography color="error">
          {t("text.notFound", { defaultValue: "Company not found." })}
        </Typography>
        <Button startIcon={<ArrowBackSharpIcon />} onClick={() => navigate("/company/list")}>
          {t("text.back", { defaultValue: "Back" })}
        </Button>
      </Box>
    );
  }

  return (
    <div className="wrapper">
      <Card
        sx={{
          width: "100%",
          backgroundColor: "#E9FDEE",
          border: ".5px solid #FF7722",
          marginTop: "7vh",
        }}
      >
        <Paper sx={{ p: 2 }}>
          <Grid container alignItems="center" spacing={2} sx={{ mb: 1 }}>
            <Grid item>
              <Button
                startIcon={<ArrowBackSharpIcon />}
                onClick={() => navigate("/company/list")}
                variant="outlined"
              >
                {t("text.back", { defaultValue: "Back" })}
              </Button>
            </Grid>
            <Grid item xs>
              <Typography variant="h5" component="h1">
                {company.companyName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {company.companyEmail} · {company.database?.dbName}
              </Typography>
            </Grid>
            <Grid item>
              <Chip
                size="small"
                label={company.displayStatus ?? company.subscription?.status}
                color={statusColor(String(company.displayStatus ?? company.subscription?.status))}
                variant="outlined"
              />
            </Grid>
          </Grid>

          <Tabs value={tab} onChange={handleTab} variant="scrollable" scrollButtons="auto">
            <Tab label={t("text.overview", { defaultValue: "Overview" })} />
            <Tab label={t("text.billing", { defaultValue: "Billing" })} />
            <Tab label={t("text.users", { defaultValue: "Users" })} />
            <Tab label={t("text.usage", { defaultValue: "Usage" })} />
            <Tab label={t("text.vehicles", { defaultValue: "Vehicles" })} />
            <Tab label={t("text.auditLog", { defaultValue: "Audit log" })} />
          </Tabs>
          <Divider sx={{ mb: 2 }} />

          {tab === 0 && (
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.companyAddress", { defaultValue: "Address" })}
                </Typography>
                <Typography>{company.companyAddress}</Typography>
                <Typography variant="body2">
                  {company.city}, {company.state} {company.pincode}, {company.country}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.admin", { defaultValue: "Admin" })}
                </Typography>
                <Typography>
                  {company.admin?.name} — {company.admin?.email} — {company.admin?.phone}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.industryType", { defaultValue: "Industry" })}
                </Typography>
                <Typography>{company.industryType || "—"}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.fleetSize", { defaultValue: "Fleet size" })}
                </Typography>
                <Typography>{company.fleetSize ?? "—"}</Typography>
              </Grid>
            </Grid>
          )}

          {tab === 1 && (
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.plan", { defaultValue: "Plan" })}
                </Typography>
                <Typography>{company.subscription?.plan}</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.startSubscription", { defaultValue: "Start" })}
                </Typography>
                <Typography>{company.fromDate || company.subscription?.fromDate}</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.endSubscription", { defaultValue: "End" })}
                </Typography>
                <Typography>{company.toDate || company.subscription?.toDate}</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" color="text.secondary">
                  {t("text.status", { defaultValue: "Status" })}
                </Typography>
                <Chip
                  size="small"
                  label={company.subscription?.status}
                  color={statusColor(String(company.subscription?.status))}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">
                  {t("text.billingNote", {
                    defaultValue: "Payment method and invoicing can be linked here in a future phase.",
                  })}
                </Typography>
              </Grid>
            </Grid>
          )}

          {tab === 2 && (
            <Box sx={{ height: 420, width: "100%" }}>
              <DataGrid
                rows={usersState.rows}
                columns={userCols}
                rowCount={usersState.total}
                paginationMode="server"
                paginationModel={{ page: usersState.page, pageSize: usersState.pageSize }}
                onPaginationModelChange={(m) => {
                  void loadUsers(m.page, m.pageSize);
                }}
                pageSizeOptions={[5, 10, 25]}
                slots={{ toolbar: GridToolbar }}
                disableRowSelectionOnClick
              />
            </Box>
          )}

          {tab === 3 && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {t("text.users", { defaultValue: "Users" })} (tenant)
                  </Typography>
                  <Typography variant="h4">{usage?.userCount ?? "—"}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {t("text.vehicles", { defaultValue: "Vehicles" })}
                  </Typography>
                  <Typography variant="h4">{usage?.vehicleCount ?? "—"}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {t("text.lastGps", { defaultValue: "Last track" })}
                  </Typography>
                  <Typography variant="body1">
                    {usage?.lastTrack
                      ? new Date(usage.lastTrack).toLocaleString()
                      : "—"}
                  </Typography>
                  {usage?.error && (
                    <Typography variant="caption" color="warning.main">
                      {usage.error}
                    </Typography>
                  )}
                </Paper>
              </Grid>
            </Grid>
          )}

          {tab === 4 && (
            <Box sx={{ height: 420, width: "100%" }}>
              <DataGrid
                rows={vehState.rows}
                columns={vehCols}
                rowCount={vehState.total}
                paginationMode="server"
                paginationModel={{ page: vehState.page, pageSize: vehState.pageSize }}
                onPaginationModelChange={(m) => {
                  void loadVehicles(m.page, m.pageSize);
                }}
                pageSizeOptions={[5, 10, 25]}
                slots={{ toolbar: GridToolbar }}
                disableRowSelectionOnClick
              />
            </Box>
          )}

          {tab === 5 && (
            <Box sx={{ height: 420, width: "100%" }}>
              <DataGrid
                rows={auditState.rows}
                columns={auditCols}
                rowCount={auditState.total}
                paginationMode="server"
                paginationModel={{ page: auditState.page, pageSize: auditState.pageSize }}
                onPaginationModelChange={(m) => {
                  void loadAudit(m.page, m.pageSize);
                }}
                pageSizeOptions={[5, 10, 25]}
                slots={{ toolbar: GridToolbar }}
                disableRowSelectionOnClick
              />
            </Box>
          )}
        </Paper>
      </Card>
    </div>
  );
}
