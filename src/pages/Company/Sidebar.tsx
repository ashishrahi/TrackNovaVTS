import { useState } from "react";
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Box,
    Collapse,
    Typography,
    Divider
} from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import SecurityIcon from "@mui/icons-material/Security";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

// Sidebar menu structure with subheadings
const menuItems = [
    {
        title: "Admin Panel",
        items: [
            {
                name: "Admin",
                icon: <BusinessIcon />,
                subItems: [
                    { name: "Profile", path: "", icon: <PeopleIcon /> },
                    { name: "Security", path: "", icon: <SecurityIcon /> }
                ]
            }
        ]
    },
    {
        title: "Company Management",
        items: [
            {
                name: "Company",
                icon: <BusinessIcon />,
                subItems: [
                    { name: "CompanyList", path: "/company", icon: <PeopleIcon /> },
                    { name: "Security", path: "", icon: <SecurityIcon /> }
                ]
            }
        ]
    },
    {
        title: "Settings",
        items: [
            {
                name: "Settings",
                icon: <SettingsIcon />,
                subItems: [
                    { name: "Profile Settings", path: "", icon: <AccountCircleIcon /> },
                    { name: "Security Settings", path: "", icon: <SecurityIcon /> }
                ]
            }
        ]
    }
];

const Sidebar = ({ mobileOpen, handleDrawerToggle }: { mobileOpen: boolean; handleDrawerToggle: () => void }) => {
    const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
    const navigate = useNavigate();
    const handleToggle = (menuName: string) => {
        setOpenMenus((prev) => ({ ...prev, [menuName]: !prev[menuName] }));
    };

    return (
        <>
            {/* Permanent Drawer for Desktop */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    [`& .MuiDrawer-paper`]: {
                        width: drawerWidth,
                        boxSizing: "border-box",
                        backgroundColor: "rgba(255, 255, 255, 0.1)", // Semi-transparent background
                        backdropFilter: "blur(10px)", // Blur effect
                        WebkitBackdropFilter: "blur(10px)", // For Safari
                    },
                    display: { xs: "none", sm: "block" },
                }}
                open
            >
                <Box sx={{ marginTop: "30%", padding: 2 }}>
                    <List>
                        {menuItems.map((section, sectionIndex) => (
                            <div key={sectionIndex}>
                                {/* Subheading */}
                                <Typography variant="subtitle2" sx={{ pl: 2, mt: 2, fontWeight: "bold", color: "gray" }}>
                                    {section.title}
                                </Typography>
                                <Divider sx={{ mb: 1 }} />

                                {section.items.map((menu, menuIndex) => (
                                    <div key={menuIndex}>
                                        {/* Parent Menu Item */}
                                        <ListItem disablePadding>
                                            <ListItemButton onClick={() => handleToggle(menu.name)}>
                                                <ListItemIcon sx={{ color: "#1976D2" }}>{menu.icon}</ListItemIcon>
                                                <ListItemText primary={menu.name} />
                                                {openMenus[menu.name] ? <ExpandLess /> : <ExpandMore />}
                                            </ListItemButton>
                                        </ListItem>

                                        {/* Submenu Items (Collapsible) */}
                                        <Collapse in={openMenus[menu.name]} timeout="auto" unmountOnExit>
                                            <List component="div" disablePadding sx={{ pl: 4 }}>
                                                {menu.subItems.map((subItem, subIndex) => (
                                                    <ListItem key={subIndex} disablePadding>
                                                        <ListItemButton component="a" onClick={(e)=> {
                                                            e.preventDefault();
                                                            navigate(subItem.path)
                                                        }} >
                                                            <ListItemIcon sx={{ color: "#1976D2" }}>{subItem.icon}</ListItemIcon>
                                                            <ListItemText primary={subItem.name} />
                                                        </ListItemButton>
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Collapse>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </List>
                </Box>
            </Drawer>

            {/* Temporary Drawer for Mobile */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{
                    display: { xs: "block", sm: "none" },
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        backgroundColor: "rgba(255, 255, 255, 0.1)", // Semi-transparent background
                        backdropFilter: "blur(10px)", // Blur effect
                        WebkitBackdropFilter: "blur(10px)", // For Safari
                    },
                }}
            >
                <Box sx={{ marginTop: "30%", padding: 2 }}>
                    <List>
                        {menuItems.map((section, sectionIndex) => (
                            <div key={sectionIndex}>
                                {/* Subheading */}
                                <Typography variant="subtitle2" sx={{ pl: 2, mt: 2, fontWeight: "bold", color: "gray" }}>
                                    {section.title}
                                </Typography>
                                <Divider sx={{ mb: 1 }} />

                                {section.items.map((menu, menuIndex) => (
                                    <div key={menuIndex}>
                                        {/* Parent Menu Item */}
                                        <ListItem disablePadding>
                                            <ListItemButton onClick={() => handleToggle(menu.name)}>
                                                <ListItemIcon sx={{ color: "#1976D2" }}>{menu.icon}</ListItemIcon>
                                                <ListItemText primary={menu.name} />
                                                {openMenus[menu.name] ? <ExpandLess /> : <ExpandMore />}
                                            </ListItemButton>
                                        </ListItem>

                                        {/* Submenu Items (Collapsible) */}
                                        <Collapse in={openMenus[menu.name]} timeout="auto" unmountOnExit>
                                            <List component="div" disablePadding sx={{ pl: 4 }}>
                                                {menu.subItems.map((subItem, subIndex) => (
                                                    <ListItem key={subIndex} disablePadding>
                                                        <ListItemButton component="a" href={subItem.path}>
                                                            <ListItemIcon sx={{ color: "#1976D2" }}>{subItem.icon}</ListItemIcon>
                                                            <ListItemText primary={subItem.name} />
                                                        </ListItemButton>
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Collapse>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );
};

export default Sidebar;
