import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BarChartIcon from "@mui/icons-material/BarChart";
import EmailIcon from "@mui/icons-material/Email";
import SecurityIcon from "@mui/icons-material/Security";
import { useNavigate } from "react-router-dom";

const links = [
  { title: "Home dashboard", desc: "Fleet overview, maps, and live metrics.", path: "/home", icon: <DashboardIcon color="primary" /> },
  { title: "Reports", desc: "Fuel, movement, and vehicle detail reports.", path: "/reports", icon: <BarChartIcon color="primary" /> },
  { title: "Email system", desc: "Campaigns, groups, and templates.", path: "/emailsystem/group", icon: <EmailIcon color="primary" /> },
  { title: "Admin & security", desc: "Menus, masters, roles, and permissions.", path: "/Admin", icon: <SecurityIcon color="primary" /> },
];

export default function MasterPageIndex() {
  const navigate = useNavigate();
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", width: 1, px: { xs: 0, sm: 1 } }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h5" component="h1" fontWeight={700}>
          Section home
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Jump to a frequently used area. Your permissioned modules still apply from the sidebar.
        </Typography>
      </Stack>
      <Grid container spacing={2}>
        {links.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.path}>
            <Card variant="outlined" sx={{ height: 1 }}>
              <CardActionArea onClick={() => navigate(item.path)} sx={{ height: 1, alignItems: "stretch" }}>
                <CardContent>
                  <Stack spacing={1.5}>
                    {item.icon}
                    <Typography variant="subtitle1" fontWeight={600}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.desc}
                    </Typography>
                    <Button size="small" variant="outlined" sx={{ alignSelf: "flex-start", mt: 1 }}>
                      Open
                    </Button>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
