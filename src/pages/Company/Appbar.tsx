import { AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { removeSaasLoginToken } from "../../redux/features/authSlice";
import api from "../../utils/Url";
import { toast } from "react-toastify";


interface HeaderProps {
    handleDrawerToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ handleDrawerToggle }) => {
    // State for menu
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [notificationAnchorEl, setNotificationAnchorEl] = React.useState<null | HTMLElement>(null);

    const navigate = useNavigate();
    const dispatch = useDispatch()

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = async() => {
        const response = await api.post("/v2/auth/logout")
        if(response.status !== 200){
            toast.error(response?.data?.ErrorResponse || response?.data?.message)
        }

        setAnchorEl(null);
        dispatch(removeSaasLoginToken());
        navigate(response?.data?.data?.navigateTo, {replace: true});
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
                        onClose={handleMenuClose}
                    >
                        <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
                        <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
