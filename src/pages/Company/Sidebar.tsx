import { Box, Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, useMediaQuery, useTheme } from "@mui/material";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const companyNavItems = [
  { name: "Company List", path: "/company/list", icon: <ListAltIcon /> },
  { name: "Add Company", path: "/company/create", icon: <AddBusinessIcon /> },
];

const Sidebar = ({
  mobileOpen,
  handleDrawerToggle,
}: {
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || (path === "/company/list" && location.pathname === "/company");

  const listBody = (
    <Box sx={{ marginTop: { xs: 4, sm: "30%" }, padding: 2 }}>
      <Typography variant="subtitle2" sx={{ pl: 2, mt: 1, fontWeight: "bold", color: "text.secondary" }}>
        Company
      </Typography>
      <Divider sx={{ mb: 1 }} />
      <List component="nav" dense>
        {companyNavItems.map((item) => (
          <ListItemButton
            key={item.path}
            selected={isActive(item.path)}
            onClick={() => {
              navigate(item.path);
              if (isSmallScreen) handleDrawerToggle();
            }}
            sx={{
              borderRadius: 1,
              mb: 0.5,
              "&.Mui-selected": {
                bgcolor: "action.selected",
              },
            }}
          >
            <ListItemIcon sx={{ color: "primary.main", minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.name} primaryTypographyProps={{ fontWeight: isActive(item.path) ? 600 : 400 }} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          },
          display: { xs: "none", sm: "block" },
        }}
        open
      >
        {listBody}
      </Drawer>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          },
        }}
      >
        {listBody}
      </Drawer>
    </>
  );
};

export default Sidebar;
