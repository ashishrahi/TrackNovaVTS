import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "../../api/errorMessage";
import {
  createSupportTicket,
  getOwnerCompanyIdFromAccessToken,
  listSupportTickets,
  updateSupportTicket,
} from "../../api/saasBusiness";

export default function SupportCenterPage() {
  const token = useSelector((s: any) => s?.authSlice?.saasLoginToken?.accessToken) as string | undefined;
  const companyIdDefault = useMemo(() => getOwnerCompanyIdFromAccessToken(token), [token]);

  const [companyId, setCompanyId] = useState(companyIdDefault);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [tickets, setTickets] = useState<any[]>([]);

  const loadTickets = async () => {
    if (!companyId.trim()) {
      toast.error("Company ID is required");
      return;
    }
    try {
      setLoading(true);
      const rows = await listSupportTickets({ companyId: companyId.trim() });
      setTickets(rows);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to load tickets"));
    } finally {
      setLoading(false);
    }
  };

  const submitTicket = async () => {
    if (!companyId.trim() || !title.trim() || !description.trim()) {
      toast.error("Company ID, title and description are required");
      return;
    }
    try {
      setLoading(true);
      await createSupportTicket({
        companyId: companyId.trim(),
        title: title.trim(),
        description: description.trim(),
        priority: priority as "low" | "medium" | "high",
      });
      setTitle("");
      setDescription("");
      toast.success("Support ticket created");
      await loadTickets();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to create ticket"));
    } finally {
      setLoading(false);
    }
  };

  const markResolved = async (id: string) => {
    try {
      setLoading(true);
      await updateSupportTicket(id, { status: "resolved" });
      await loadTickets();
      toast.success("Ticket marked as resolved");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to update ticket"));
    } finally {
      setLoading(false);
    }
  };

  const columns: GridColDef[] = [
    { field: "title", headerName: "Title", flex: 1.1, minWidth: 220 },
    { field: "priority", headerName: "Priority", width: 120 },
    {
      field: "status",
      headerName: "Status",
      width: 140,
      renderCell: (p) => <Chip size="small" label={String(p.value || "open")} />,
    },
    {
      field: "createdAt",
      headerName: "Created",
      width: 180,
      valueGetter: (v, row) => (row?.createdAt ? new Date(row.createdAt).toLocaleString() : "-"),
    },
    {
      field: "action",
      headerName: "Action",
      width: 160,
      sortable: false,
      renderCell: (p) => (
        <Button
          size="small"
          variant="outlined"
          disabled={String(p.row?.status || "").toLowerCase() === "resolved"}
          onClick={() => markResolved(String(p.row?._id))}
        >
          Resolve
        </Button>
      ),
    },
  ];

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      <Stack spacing={2}>
        <Typography variant="h4" fontWeight={700}>
          Support Center
        </Typography>

        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ mb: 1 }}>
              Create Ticket
            </Typography>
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
                <TextField label="Title" fullWidth value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Priority"
                  select
                  fullWidth
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Description"
                  fullWidth
                  multiline
                  minRows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Grid>
            </Grid>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
              <Button variant="contained" onClick={submitTicket} disabled={loading}>
                Create Ticket
              </Button>
              <Button variant="outlined" onClick={loadTickets} disabled={loading}>
                Refresh Tickets
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ mb: 1 }}>
              Ticket List
            </Typography>
            {!tickets.length ? (
              <Alert severity="info">No tickets found for the selected company.</Alert>
            ) : (
              <Box sx={{ width: "100%" }}>
                <DataGrid
                  autoHeight
                  rows={tickets}
                  getRowId={(r) => r._id}
                  columns={columns}
                  disableRowSelectionOnClick
                  pageSizeOptions={[10, 20, 50]}
                  initialState={{
                    pagination: { paginationModel: { pageSize: 10, page: 0 } },
                  }}
                />
              </Box>
            )}
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
