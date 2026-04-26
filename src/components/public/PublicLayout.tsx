import { Box } from "@mui/material";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { APP_TITLE } from "../../config/brand";
import PublicFooter from "./PublicFooter";
import PublicNavbar from "./PublicNavbar";

const PublicLayout = () => {
  useEffect(() => {
    document.title = APP_TITLE;
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <PublicNavbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <PublicFooter />
    </Box>
  );
};

export default PublicLayout;
