import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Box, CssBaseline, Toolbar, useMediaQuery, Theme } from "@mui/material";
import Sidebar from "./Sidebar.tsx";
import Header from "./Appbar.tsx";
import BreadcrumbsComponent from "./Breadcrumbs.tsx"; // Import Breadcrumbs
import { useDispatch } from "react-redux";
import { removeCompanies } from "../../redux/features/companySlice.ts";

const drawerWidth = 240;

const Company = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const isSmallScreen = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    useEffect(() => {
        // if (loginSuccessStatus) {
          sessionStorage.setItem("currentPath", location.pathname)
        // }
      }, [location])

    useEffect(()=>{

        return ()=>{
            dispatch(removeCompanies());
        }
    })

    return (
        <Box sx={{ height: "100vh", bgcolor: "background.default" }}>
            <CssBaseline />

            {/* Header (AppBar) */}
            <Header handleDrawerToggle={handleDrawerToggle} />

            {/* Sidebar */}
            <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} />

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    ml: isSmallScreen ? 0 : `${drawerWidth}px`,
                    transition: "margin 0.3s ease-in-out",
                }}
            >
                <Toolbar />
                
                {/* Breadcrumbs Component */}
                <BreadcrumbsComponent />

                {/* Page Content */}
                <Outlet />
            </Box>
        </Box>
    );
};

export default Company;
