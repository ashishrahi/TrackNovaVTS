import { Box, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { PUBLIC_BRAND_BAR } from "./publicBrand";

const DashboardMockPreview = () => (
  <Paper
    elevation={8}
    sx={{
      borderRadius: 2,
      overflow: "hidden",
      maxWidth: 520,
      width: "100%",
      boxShadow: "0 24px 64px rgba(15, 23, 42, 0.2)",
    }}
  >
    <Box
      sx={{
        height: 6,
        background: PUBLIC_BRAND_BAR,
      }}
    />
    <Box
      sx={{
        px: 2,
        py: 1.5,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center">
        <GpsFixedIcon color="primary" fontSize="small" />
        <Typography variant="subtitle2" fontWeight={700}>
          Live fleet
        </Typography>
      </Stack>
      <Typography variant="caption" color="text.secondary">
        Updated now
      </Typography>
    </Box>
    <Box sx={{ p: 2, bgcolor: (t) => t.palette.grey[50] }}>
      <Box
        sx={{
          height: 140,
          borderRadius: 1,
          mb: 2,
          background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%)",
          position: "relative",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 12,
            height: 12,
            borderRadius: "50%",
            bgcolor: "primary.main",
            boxShadow: "0 0 0 8px rgba(0, 51, 128, 0.2)",
          }}
        />
        {[
          { t: 18, l: 22 },
          { t: 55, l: 68 },
          { t: 32, l: 78 },
        ].map((p, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              top: `${p.t}%`,
              left: `${p.l}%`,
              width: 8,
              height: 8,
              borderRadius: 1,
              bgcolor: "success.main",
              opacity: 0.85,
            }}
          />
        ))}
      </Box>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Paper variant="outlined" sx={{ flex: 1, p: 1.2 }}>
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.5 }}>
            <LocalShippingIcon color="action" fontSize="small" />
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Active
            </Typography>
          </Stack>
          <Typography variant="h6" fontWeight={800}>
            142
          </Typography>
        </Paper>
        <Paper variant="outlined" sx={{ flex: 1, p: 1.2 }}>
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.5 }}>
            <ShowChartIcon color="action" fontSize="small" />
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Uptime
            </Typography>
          </Stack>
          <Typography variant="h6" fontWeight={800}>
            99.9%
          </Typography>
        </Paper>
      </Stack>
      <Box sx={{ mb: 0.5 }}>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          Daily utilization
        </Typography>
        <Stack direction="row" spacing={0.4} alignItems="flex-end" sx={{ mt: 0.5, height: 40 }}>
          {[40, 55, 35, 70, 45, 80, 60].map((h, i) => (
            <Box
              key={i}
              sx={{
                flex: 1,
                height: `${h}%`,
                minHeight: 8,
                borderRadius: 0.5,
                bgcolor: i === 5 ? "primary.main" : "action.disabledBackground",
              }}
            />
          ))}
        </Stack>
      </Box>
      <LinearProgress variant="determinate" value={78} sx={{ height: 6, borderRadius: 1, mt: 1 }} />
    </Box>
  </Paper>
);

export default DashboardMockPreview;
