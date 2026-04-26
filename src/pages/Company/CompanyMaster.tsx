import Paper from "@mui/material/Paper";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import ToastApp from "../../ToastApp";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { GridColDef, GridPaginationModel, GridRowSelectionModel, GridSortModel } from "@mui/x-data-grid";
import api from "../../utils/Url";
import Languages from "../../Languages";
import { Language } from "react-transliterate";
import DataGrids from "../../utils/Datagrids";
import { useDispatch } from "react-redux";
import { addCompanies } from "../../redux/features/companySlice";
import { addAuthData } from "../../redux/features/authSlice";
import fileDownload from "js-file-download";
import Papa from "papaparse";

type CompanyDisplayStatus = "Pending" | "Active" | "Suspended" | "Trial Expired";

const STATUS_FILTER_OPTIONS: { value: "all" | CompanyDisplayStatus; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "Pending", label: "Pending" },
  { value: "Active", label: "Active" },
  { value: "Suspended", label: "Suspended" },
  { value: "Trial Expired", label: "Trial Expired" },
];

function statusChipColor(status: CompanyDisplayStatus): "default" | "primary" | "secondary" | "success" | "warning" | "error" {
  switch (status) {
    case "Active":
      return "success";
    case "Pending":
      return "warning";
    case "Suspended":
      return "error";
    case "Trial Expired":
      return "secondary";
    default:
      return "default";
  }
}

const SORT_API: Record<string, string> = {
  companyName: "companyName",
  companyEmail: "companyEmail",
  displayStatus: "subscriptionStatus",
  fromDate: "subscriptionFromDate",
  toDate: "subscriptionToDate",
  createdAt: "createdAt",
};

export default function CompanyMaster() {
  const [rows, setRows] = useState<any[]>([]);
  const [columns, setColumns] = useState<GridColDef[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState<Language>("en");
  const [search, setSearch] = useState("");
  const [searchDebounced, setSearchDebounced] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | CompanyDisplayStatus>("all");
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });
  const [sortModel, setSortModel] = useState<GridSortModel>([{ field: "companyName", sort: "asc" }]);
  const [rowCount, setRowCount] = useState(0);
  const [selectionModel, setSelectionModel] = useState<GridRowSelectionModel>([]);
  const [stats, setStats] = useState<{
    total: number;
    active: number;
    pending: number;
    suspended: number;
    trialExpired: number;
    expiring7d: number;
  } | null>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    const tmr = window.setTimeout(() => setSearchDebounced(search.trim()), 350);
    return () => window.clearTimeout(tmr);
  }, [search]);

  const routeChangeEdit = useCallback(
    (row: any) => {
      navigate(`/company/edit/${row._id}`, { state: row });
    },
    [navigate]
  );

  const routeChangeView = useCallback(
    (row: any) => {
      navigate(`/company/view/${row._id}`, { state: row });
    },
    [navigate]
  );

  const routeChangeAdd = () => {
    navigate("/company/create");
  };

  const handleCompanyNameClick = useCallback(
    async (dbName: string, ownerId: string, adminName: string) => {
      const values = {
        dbName: dbName,
        ownerId: ownerId,
        adminName: adminName,
      };

      const response: any = await api.post("/v2/company/switchCompany", values);

      if (response.status === 200) {
        const userData: any = {
          username: response?.data?.data?.username,
          password: "dummy",
        };
        const loginResponse = await api.post("/v2/auth/tenant-login", {
          ...userData,
          dbName: values.dbName,
        });

        localStorage.setItem("loginSuccessStatus", "true");
        localStorage.setItem("isLoggedIn", "true");
        dispatch(addAuthData(loginResponse?.data?.data));
        navigate("/home");
      }
    },
    [dispatch, navigate]
  );

  const loadStats = useCallback(async () => {
    try {
      const res = await api.get("/v2/company/stats");
      if (res.data?.data) {
        setStats(res.data.data);
      }
    } catch {
      /* optional */
    }
  }, []);

  const loadCompanies = useCallback(async () => {
    try {
      setIsLoading(true);
      const primary = sortModel[0];
      const sortField = primary?.field ? SORT_API[primary.field] || "companyName" : "companyName";
      const sortOrder = primary?.sort === "desc" ? "desc" : "asc";
      const response = await api.get("/v2/company", {
        params: {
          page: paginationModel.page + 1,
          pageSize: paginationModel.pageSize,
          search: searchDebounced,
          status: statusFilter,
          sortField,
          sortOrder,
        },
      });
      const list = response?.data?.data ?? [];
      const total = response?.data?.totalCount ?? list.length;
      setRowCount(Number(total));
      const withSerial = list.map((row: any, i: number) => ({
        ...row,
        serialNo: paginationModel.page * paginationModel.pageSize + i + 1,
        id: row._id,
      }));
      setRows(withSerial);
      dispatch(addCompanies(withSerial));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, paginationModel, searchDebounced, sortModel, statusFilter]);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  useEffect(() => {
    void loadCompanies();
  }, [loadCompanies]);

  useEffect(() => {
    setPaginationModel((m) => ({ ...m, page: 0 }));
  }, [searchDebounced, statusFilter]);

  const buildColumns = useCallback((): GridColDef[] => {
    return [
      {
        field: "serialNo",
        headerName: t("text.SrNo"),
        width: 70,
        headerClassName: "MuiDataGrid-colCell",
        sortable: false,
      },
      {
        field: "displayStatus",
        headerName: t("text.status", { defaultValue: "Status" }),
        width: 130,
        headerClassName: "MuiDataGrid-colCell",
        renderCell: (params) => (
          <Chip
            size="small"
            label={params.value as CompanyDisplayStatus}
            color={statusChipColor(params.value as CompanyDisplayStatus)}
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        ),
      },
      {
        field: "companyName",
        headerName: t("text.companyName"),
        width: 190,
        headerClassName: "MuiDataGrid-colCell",
        renderCell: (params) => (
          <span
            style={{
              cursor: "pointer",
              color: "blue",
              fontWeight: "500",
              textDecoration: "underline",
            }}
            onClick={() => {
              handleCompanyNameClick(params.row.database?.dbName, params.row?._id, params.row?.admin?.name);
            }}
          >
            {params.value}
          </span>
        ),
      },
      {
        field: "industryType",
        headerName: t("text.industryType"),
        width: 150,
        headerClassName: "MuiDataGrid-colCell",
      },
      {
        field: "companyPhone",
        headerName: t("text.companyPhone"),
        width: 150,
        headerClassName: "MuiDataGrid-colCell",
      },
      {
        field: "companyAddress",
        headerName: t("text.companyAddress"),
        flex: 1,
        headerClassName: "MuiDataGrid-colCell",
      },
      {
        field: "fromDate",
        headerName: t("text.startSubscription"),
        flex: 1,
        headerClassName: "MuiDataGrid-colCell",
      },
      {
        field: "toDate",
        headerName: t("text.endSubscription"),
        flex: 1,
        headerClassName: "MuiDataGrid-colCell",
      },
      {
        field: "actions",
        headerClassName: "MuiDataGrid-colCell",
        headerName: t("text.Action"),
        width: 150,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", marginTop: "5px" }}
          >
            <EditIcon
              style={{
                fontSize: "20px",
                color: "blue",
                cursor: "pointer",
              }}
              className="cursor-pointer"
              onClick={() => routeChangeEdit(params.row)}
            />
            <VisibilityIcon
              sx={{
                fontSize: "20px",
                color: "primary",
                cursor: "pointer",
              }}
              onClick={() => {
                routeChangeView(params.row);
              }}
            />
            <DeleteIcon
              style={{
                fontSize: "20px",
                color: "red",
                cursor: "pointer",
              }}
              onClick={() => {
                setDeleteTarget({ id: String(params.row.id), name: params.row.companyName || "this company" });
              }}
            />
          </Stack>
        ),
      },
    ];
  }, [t, handleCompanyNameClick, routeChangeEdit, routeChangeView]);

  useEffect(() => {
    setColumns(buildColumns() as any);
  }, [buildColumns]);

  const runDelete = useCallback(
    (companyId: string) => {
      api
        .delete(`/v2/company/${companyId}`)
        .then((response) => {
          if (response.data?.isSuccess) {
            toast.success(response.data.message || "Company removed");
          } else {
            toast.error(response.data?.message || "Delete failed");
          }
          setDeleteTarget(null);
          setSelectionModel([]);
          void loadCompanies();
          void loadStats();
        })
        .catch((err) => {
          const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
          toast.error(msg || "Delete failed");
          setDeleteTarget(null);
        });
    },
    [loadCompanies, loadStats]
  );

  const selectedIds = useMemo(
    () => (Array.isArray(selectionModel) ? selectionModel.map((x) => String(x)) : []),
    [selectionModel]
  );

  const runBulk = useCallback(
    async (action: "activate" | "suspend" | "export" | "delete") => {
      if (!selectedIds.length) {
        toast.info("Select at least one company.");
        return;
      }
      if (action === "delete") {
        const ok = window.confirm(
          t("text.confirmBulkDelete", {
            count: selectedIds.length,
            defaultValue: `Delete ${selectedIds.length} company(ies)? This cannot be undone.`,
          })
        );
        if (!ok) return;
      }
      try {
        if (action === "export") {
          const res = await api.post("/v2/company/bulk", { action: "export", ids: selectedIds });
          const companies = res.data?.data?.companies ?? [];
          const exportRows = companies.map((c: any) => ({
            companyName: c.companyName,
            companyEmail: c.companyEmail,
            status: c.subscription?.status,
            plan: c.subscription?.plan,
            toDate: c.subscription?.toDate,
            dbName: c.database?.dbName,
          }));
          const csv = Papa.unparse(exportRows);
          const stamp = new Date().toISOString().slice(0, 10);
          fileDownload(csv, `companies-bulk-${stamp}.csv`);
          toast.success("Export ready.");
          return;
        }
        await api.post("/v2/company/bulk", { action, ids: selectedIds });
        toast.success(
          action === "delete"
            ? "Removed."
            : action === "activate"
            ? "Activated."
            : "Suspended."
        );
        setSelectionModel([]);
        void loadCompanies();
        void loadStats();
      } catch (e: any) {
        toast.error(e?.response?.data?.message || "Bulk action failed");
      }
    },
    [loadCompanies, loadStats, selectedIds, t]
  );

  const handleExportCsv = useCallback(() => {
    if (rows.length === 0) {
      toast.info("No rows on this page to export. Adjust filters or use bulk export for selection.");
      return;
    }
    const exportRows = rows.map((row) => ({
      serialNo: row.serialNo,
      status: row.displayStatus,
      companyName: row.companyName,
      companyEmail: row.companyEmail,
      industryType: row.industryType,
      companyPhone: row.companyPhone,
      companyAddress: row.companyAddress,
      adminName: row.admin?.name,
      fromDate: row.fromDate,
      toDate: row.toDate,
    }));
    const csv = Papa.unparse(exportRows);
    const stamp = new Date().toISOString().slice(0, 10);
    fileDownload(csv, `companies-page-${stamp}.csv`);
  }, [rows]);

  const adjustedColumns = columns.map((column) => ({
    ...column,
  }));

  return (
    <div className="wrapper">
      <Card
        style={{
          width: "100%",
          backgroundColor: "#E9FDEE",
          border: ".5px solid #FF7722 ",
          marginTop: "7vh",
        }}
      >
        <Paper
          sx={{
            width: "100%",
            overflow: "hidden",
            "& .MuiDataGrid-colCell": {
              backgroundColor: `var(--grid-headerBackground)`,
              color: `var(--grid-headerColor)`,
              fontSize: 17,
              fontWeight: 900,
            },
          }}
          style={{ padding: "10px" }}
        >
          <Grid container spacing={1}>
            <Grid item lg={10} md={10} xs={12}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{ marginLeft: "10px", paddingY: "20px" }}
                align="left"
              >
                {t("text.companyList")}
              </Typography>
            </Grid>
            <Grid item lg={2} md={2} xs={12} marginTop={2}>
              <select
                className="language-dropdown"
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
              >
                {Languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </Grid>
          </Grid>

          {stats && (
            <Stack direction="row" flexWrap="wrap" useFlexGap gap={1} sx={{ mx: 1, mb: 2 }}>
              <Chip label={`${t("text.total", { defaultValue: "Total" })}: ${stats.total}`} color="primary" variant="outlined" />
              <Chip label={`${t("text.active", { defaultValue: "Active" })}: ${stats.active}`} color="success" variant="outlined" />
              <Chip label={`${t("text.pending", { defaultValue: "Pending" })}: ${stats.pending}`} color="warning" variant="outlined" />
              <Chip label={`${t("text.suspended", { defaultValue: "Suspended" })}: ${stats.suspended}`} color="error" variant="outlined" />
              <Chip label={`${t("text.trialExpired", { defaultValue: "Trial / expired" })}: ${stats.trialExpired}`} color="secondary" variant="outlined" />
              <Chip
                label={`${t("text.expiring7d", { defaultValue: "Expiring (7d)" })}: ${stats.expiring7d}`}
                color="default"
                variant="outlined"
              />
            </Stack>
          )}

          <Divider />

          <Box height={10} />

          <Stack
            direction="row"
            flexWrap="wrap"
            useFlexGap
            gap={1}
            alignItems="center"
            justifyContent="space-between"
            sx={{ marginLeft: "10px", marginRight: "10px", mb: 2 }}
          >
            <Button
              onClick={routeChangeAdd}
              variant="contained"
              endIcon={<AddCircleIcon />}
              size="large"
            >
              {t("text.addCompany")}
            </Button>
            <Stack direction="row" flexWrap="wrap" useFlexGap gap={1.5} alignItems="center">
              <TextField
                size="small"
                label={t("text.search", { defaultValue: "Search" })}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("text.companyName", { defaultValue: "Company, email, phone…" })}
                sx={{ minWidth: 220 }}
              />
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <InputLabel id="company-status-filter">{t("text.status", { defaultValue: "Status" })}</InputLabel>
                <Select<"all" | CompanyDisplayStatus>
                  labelId="company-status-filter"
                  label={t("text.status", { defaultValue: "Status" })}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as "all" | CompanyDisplayStatus)}
                >
                  {STATUS_FILTER_OPTIONS.map((o) => (
                    <MenuItem key={o.value} value={o.value}>
                      {o.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Button
                variant="outlined"
                startIcon={<FileDownloadIcon />}
                onClick={handleExportCsv}
                size="medium"
                sx={{ textTransform: "none" }}
              >
                {t("text.export", { defaultValue: "Export page CSV" })}
              </Button>
            </Stack>
          </Stack>

          <Stack
            direction="row"
            flexWrap="wrap"
            useFlexGap
            gap={1}
            alignItems="center"
            sx={{ marginLeft: "10px", marginRight: "10px", mb: 2 }}
          >
            <Typography variant="body2" color="text.secondary">
              {t("text.bulkActions", { defaultValue: "Bulk" })} ({selectedIds.length})
            </Typography>
            <Button
              size="small"
              variant="outlined"
              color="success"
              startIcon={<PlayArrowIcon />}
              onClick={() => void runBulk("activate")}
              disabled={!selectedIds.length}
            >
              {t("text.activate", { defaultValue: "Activate" })}
            </Button>
            <Button
              size="small"
              variant="outlined"
              color="warning"
              startIcon={<PauseIcon />}
              onClick={() => void runBulk("suspend")}
              disabled={!selectedIds.length}
            >
              {t("text.suspend", { defaultValue: "Suspend" })}
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={() => void runBulk("export")}
              disabled={!selectedIds.length}
            >
              {t("text.export", { defaultValue: "Export" })}
            </Button>
            <Button
              size="small"
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => void runBulk("delete")}
              disabled={!selectedIds.length}
            >
              {t("text.delete", { defaultValue: "Delete" })}
            </Button>
          </Stack>

          <DataGrids
            isLoading={isLoading}
            rows={rows}
            columns={adjustedColumns}
            pageSizeOptions={[5, 10, 25, 50, 100]}
            initialPageSize={10}
            showQuickFilter={false}
            paginationMode="server"
            sortingMode="server"
            rowCount={rowCount}
            checkboxSelection
            rowSelectionModel={selectionModel}
            onRowSelectionModelChange={setSelectionModel}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            sortModel={sortModel}
            onSortModelChange={(m) => {
              setSortModel(m);
              setPaginationModel((p) => ({ ...p, page: 0 }));
            }}
          />
        </Paper>
      </Card>
      <ToastApp />

      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} maxWidth="xs" fullWidth>
        <DialogTitle>{t("text.delete", { defaultValue: "Delete company" })}</DialogTitle>
        <DialogContent>
          <Typography>
            {deleteTarget
              ? t("text.confirmDeleteCompany", {
                  name: deleteTarget.name,
                  defaultValue: `Delete “${deleteTarget.name}”? This cannot be undone.`,
                })
              : null}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} color="inherit">
            {t("text.cancel", { defaultValue: "Cancel" })}
          </Button>
          <Button
            onClick={() => deleteTarget && runDelete(deleteTarget.id)}
            color="error"
            variant="contained"
            autoFocus
          >
            {t("text.delete", { defaultValue: "Delete" })}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
