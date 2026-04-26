import { AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Box, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import React from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { removeAuthData, removeLoggedInUser, removeSaasLoginToken } from "../../redux/features/authSlice";
import api from "../../utils/Url";
import { toast } from "react-toastify";
import { APP_TITLE, getBrandedAppTitle } from "../../config/brand";
import { useAppBranding } from "../../hooks/useAppBranding";
import { useLoadTenantBranding } from "../../hooks/useLoadTenantBranding";
import { resetTenantBranding } from "../../redux/features/tenantBrandingSlice";
import { BrandLogoOrInitial } from "../../components/common/BrandLogoOrInitial";


interface HeaderProps {
    handleDrawerToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ handleDrawerToggle }) => {
    useLoadTenantBranding();
    const branding = useAppBranding();
    // State for menu
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [notificationAnchorEl, setNotificationAnchorEl] = React.useState<null | HTMLElement>(null);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        document.title = branding.isSuperAdmin ? APP_TITLE : getBrandedAppTitle(branding.companyName);
    }, [branding.companyName, branding.isSuperAdmin]);

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const clearProfileMenu = () => {
        setAnchorEl(null);
    };

    const handleLogout = async () => {
        clearProfileMenu();
        try {
            const response = await api.post("/v2/auth/logout");
            if (response.status !== 200) {
                toast.error(response?.data?.ErrorResponse || response?.data?.message);
            }
            try {
                localStorage.setItem("loginSuccessStatus", "false");
                localStorage.setItem("isLoggedIn", "false");
            } catch {
                // ignore
            }
            try {
                sessionStorage.clear();
            } catch {
                // ignore
            }
            dispatch(removeAuthData());
            dispatch(removeLoggedInUser());
            dispatch(removeSaasLoginToken());
            dispatch(resetTenantBranding());
            const to = response?.data?.data?.navigateTo ?? "/login";
            navigate(to, { replace: true });
        } catch (e) {
            try {
                localStorage.setItem("loginSuccessStatus", "false");
                localStorage.setItem("isLoggedIn", "false");
            } catch {
                // ignore
            }
            try {
                sessionStorage.clear();
            } catch {
                // ignore
            }
            dispatch(removeAuthData());
            dispatch(removeLoggedInUser());
            dispatch(removeSaasLoginToken());
            dispatch(resetTenantBranding());
            navigate("/login", { replace: true });
        }
    };

    const handleNotificationClick = (event: React.MouseEvent<HTMLElement>) => {
        setNotificationAnchorEl(event.currentTarget);
    };

    const handleNotificationClose = () => {
        setNotificationAnchorEl(null);
    };

    return (
        <AppBar
            position="fixed"
            elevation={2}
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                backgroundColor: "primary.main",
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* Left: Sidebar Toggle (Only visible on mobile) */}
                <IconButton 
                    color="inherit" 
                    edge="start" 
                    onClick={handleDrawerToggle} 
                    sx={{ display: { sm: "none" } }}
                >
                    <MenuIcon />
                </IconButton>

                <Button
                    component={RouterLink}
                    to="/"
                    color="inherit"
                    sx={{ textTransform: "none", fontWeight: 700, mr: 1, display: { xs: "none", sm: "inline-flex" }, gap: 1 }}
                >
                    <BrandLogoOrInitial
                        logoSrc={branding.logoSrc}
                        companyName={branding.companyName}
                        isSuperAdmin={branding.isSuperAdmin}
                        accentColor={branding.primaryColor}
                        width={160}
                        height={28}
                    />
                    {branding.companyName} site
                </Button>

                {/* Center: Dashboard Title */}
                <Typography variant="h6" fontWeight={600} sx={{ flexGrow: 1 }}>
                    Company Dashboard
                </Typography>

                {/* Right: Actions (Profile, Notifications, More) */}
                <Box sx={{ display: "flex", gap: 2 }}>
                    {/* Notifications Icon */}
                    <IconButton 
                        color="inherit" 
                        onClick={handleNotificationClick}
                    >
                        <NotificationsIcon />
                    </IconButton>
                    <Menu
                        anchorEl={notificationAnchorEl}
                        open={Boolean(notificationAnchorEl)}
                        onClose={handleNotificationClose}
                    >
                        <MenuItem onClick={handleNotificationClose}>New Notification 1</MenuItem>
                        <MenuItem onClick={handleNotificationClose}>New Notification 2</MenuItem>
                    </Menu>

                    {/* Profile Icon */}
                    <IconButton 
                        color="inherit" 
                        onClick={handleMenuClick}
                    >
                        <AccountCircleIcon />
                    </IconButton>
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={clearProfileMenu}
                    >
                        <MenuItem
                            onClick={clearProfileMenu}
                            component={RouterLink}
                            to="/home"
                        >
                            Profile
                        </MenuItem>
                        <MenuItem onClick={handleLogout}>Logout</MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
