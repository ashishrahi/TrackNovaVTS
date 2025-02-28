import * as React from "react";
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import LightModeIcon from "@mui/icons-material/LightMode";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import { MdAccountCircle, MdTranslate, MdSettings, MdColorLens, MdHelp, MdExitToApp, MdPerson, MdWork, MdCake, MdWc, MdCall, MdEmail, MdCancel, MdCheckCircle } from "react-icons/md";
import {
  Avatar,
  // Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  // Modal,
  Stack,
} from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
// import call from "../../assets/images/phone-call.png";
// import roles from "../../assets/images/role-model.png";
// import tick from "../../assets/images/check-mark.png";
// import crs from "../../assets/images/cross.png";
// import log from "../../assets/images/profile.png";
// import emails from "../../assets/images/gmail.png";
// import genders from "../../assets/images/symbol.png";
// import dobs from "../../assets/images/timetable.png";
// import id from "../../assets/images/profile1.png";
// import settings from "../../assets/images/settings.png";
// import trans from "../../assets/images/translation.png";
// import logout from "../../assets/images/logout.png";
// import logged from "../../assets/images/permission.png";
import logo from "../../assets/images/recyclebinLogo.png";
// import help from "../../assets/images/help.png";
import loged from "../../assets/images/DrawerLogo.png";
import CloseIcon from "@mui/icons-material/Close";
import dayjs from "dayjs";
// import { Home } from "@mui/icons-material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
// import Collapse from "@mui/material/Collapse";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import FolderIcon from "@mui/icons-material/Folder";
// import TouchAppIcon from "@mui/icons-material/TouchApp";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
// import WhatshotIcon from "@mui/icons-material/Whatshot";
// import GrainIcon from "@mui/icons-material/Grain";
// import names from "../../assets/images/id-card (2).png";
// import backgrd from "../../assets/images/backgroundimage.jpg";
import SearchIcon from "@mui/icons-material/Search";
import Paper from "@mui/material/Paper";
// import InputBase from "@mui/material/InputBase";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import {
  Button,
  // Card,
  // CardContent,
  // Grid,
  TextField,
} from "@mui/material";
// import ThemeIcon from "../../assets/images/themes.png";
import {
  Brightness5,
  Brightness4,
  Waves,
  WbSunny,
  Forest,
  Flag,
} from "@mui/icons-material";
import api from "../../utils/Url";
// import { toast } from "react-toastify";
// import { TreeItem } from "@mui/x-tree-view/TreeItem";
// import TreeView from "@mui/x-tree-view/TreeView";
// import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { FaRegFolderOpen } from "react-icons/fa6";
import DescriptionIcon from '@mui/icons-material/Description';
// import { FaFileLines } from "react-icons/fa6";
import { Tooltip } from '@mui/material';
import { useDispatch, useSelector } from "react-redux";
import { removeAuthData, removeLoggedInUser } from "../../redux/features/authSlice";

const drawerWidth = 280;


const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  height: "85%",
  bgcolor: "#f5f5f5",
  border: "0.0625rem solid #000",
  p: 4,
  borderRadius: 10,
};

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(12)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 2,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return { text: "Good Morning", color: "#FFFFE0", icon: <WbSunnyIcon color="warning" /> };
  } else if (hour < 17) {
    return { text: "Good Afternoon", color: "#FFE4B5", icon: <LightModeIcon color="warning" /> };
  } else {
    return { text: "Good Evening", color: "#FFDAB9", icon: <NightsStayIcon color="primary" /> };
  }
};

// Separate component for Time and Date to avoid re-rendering the entire MiniDrawer
const TimeDateDisplay = React.memo(() => {
  const [date, setDate] = React.useState(new Date());
  const greeting = getGreeting();

  React.useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  const formattedDate = React.useMemo(
    () =>
      date
        .toLocaleDateString("en-US", options)
        .split(" ")
        .map((part, index) =>
          index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)
        )
        .join(" "),
    [date]
  );

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: { xs: "center", sm: "flex-end" },
        alignItems: "center",
        gap: { xs: 1, sm: 2 },
        padding: { xs: "0.5rem", sm: "0.9375rem" },
        textAlign: "right",
        width: "100%",
        flexWrap: "wrap", // Wrap items properly
      }}
    >
      {/* Greeting */}
      <Typography
        sx={{
          fontSize: { xs: "4vw", sm: "1.5vw", md: "1.2vw" },
          color: greeting.color,
          minWidth: { xs: "10rem", sm: "11.25rem", md: "12.5rem" },
          textAlign: "right",
          display: "flex",
          alignItems: "center",
          gap: 0.5, // Spacing between icon and text
        }}
      >
        {greeting.icon} {greeting.text}
      </Typography>

      {/* Time */}
      <Typography
        sx={{
          fontSize: { xs: "3.5vw", sm: "1.2vw", md: "1vw" },
          color: "white",
          minWidth: { xs: "8.125rem", sm: "9.375rem", md: "10.625rem" },
          textAlign: "right",
          fontFamily: "monospace",
        }}
      >
        Time: {date.toLocaleTimeString()}
      </Typography>

      {/* Date */}
      <Typography
        sx={{
          fontSize: { xs: "3.5vw", sm: "1.2vw", md: "1vw" },
          color: "white",
          minWidth: { xs: "6.25rem", sm: "7.5rem", md: "8.75rem" },
          textAlign: "right",
          fontFamily: "monospace",
        }}
      >
        Date: {formattedDate}
      </Typography>
    </Box>

  );
});

export default function MiniDrawer({ items }: any) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(true);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  // const [collapseIndex, setCollapseIndex] = React.useState<any>(-1);
  const [openlogo, setOpenlogo] = React.useState(true);
  const [homeColor, setHomeColor] = React.useState("inherit");
  const { t } = useTranslation();
  const iconStyle = { color: "#42aeee", size: 24, fontSize: "24px" };
  // const [selectedSubMenu, setSelectedSubMenu] = React.useState(null);
  // const [expandedItems, setExpandedItems] = React.useState<any[]>([]);
  // const [isModalOpen, setIsModalOpen] = React.useState(false);
  // const [treedata, setTreedata] = React.useState<any>([]);
  // const [check, setCheck] = React.useState<any>([]);
  const [searchValue, setSearchValue] = React.useState("");
  const [filteredItems, setFilteredItems] = React.useState<any[]>(items);
  const [activeMenu, setActiveMenu] = React.useState<number | null>(null);
  const [openMenus, setOpenMenus] = React.useState<Set<number>>(new Set());

  const userData = useSelector((state: any) => state?.authSlice?.loggedInUser);
  const userLoginDetails = useSelector((state: any)=> state?.authSlice?.authUserData?.data?.userDetail)

  const themes = [
    { name: "light-theme", icon: <Brightness5 /> },
    { name: "dark-theme", icon: <Brightness4 /> },
    { name: "ocean-theme", icon: <Waves /> },
    { name: "sunset-theme", icon: <WbSunny /> },
    { name: "forest-theme", icon: <Forest /> },
    { name: "bhagwa-theme", icon: <Flag /> },
  ];

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchMenuItems = React.useCallback((items: any, query: string) => {
    const results = [];
    for (const menuItem of items) {
      if (menuItem.menuName.toLowerCase().includes(query.toLowerCase())) {
        results.push(menuItem);
      } else if (menuItem.children && menuItem.children.length > 0) {
        const matchingSubItems = menuItem.children.filter((subItem: any) =>
          subItem.menuName.toLowerCase().includes(query.toLowerCase())
        );
        if (matchingSubItems.length > 0) {
          results.push({ ...menuItem, children: matchingSubItems });
        }
      }
    }
    return results;
  }, []);

  const handleSearchInputChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.toLowerCase();
      setSearchValue(value);
      const filtered = value ? searchMenuItems(items, value) : items;
      setFilteredItems(filtered);
    },
    [items, searchMenuItems]
  );

  const handleNavigation = React.useCallback((path: string) => {
    navigate(path);
  }, [navigate]);

  const handleAutocompleteChange = React.useCallback(
    (event: any, value: any) => {
      const selectedItem = items.find((item: any) =>
        item.children?.some((subItem: any) => subItem.menuName === value)
      );
      if (selectedItem) {
        const selectedSubItem = selectedItem.children.find(
          (subItem: any) => subItem.menuName === value
        );
        if (selectedSubItem) {
          handleNavigation(selectedSubItem.path);
        }
      }
    },
    [items, handleNavigation]
  );

  const allMenuNames = React.useMemo(
    () =>
      items.reduce((acc: any, item: any) => {
        if (item.children) {
          return [...acc, ...item.children.map((subItem: any) => subItem.menuName)];
        }
        return acc;
      }, []),
    [items]
  );

  const handleDrawerOpen = () => {
    setOpen(true);
    setOpenlogo(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
    setOpenlogo(false);
  };

  const handleMenuClick = React.useCallback((menu: any) => {
    // event.preventDefault()
    setActiveMenu(menu.menuId);
    if (menu.children && menu.children.length > 0) {
      toggleMenu(menu.menuId);
    } else if (menu.path) {
      navigate(menu.path);
    }
  }, [navigate]);

  const toggleMenu = React.useCallback((menuId: number) => {
    setOpenMenus((prev) => {
      const newOpenMenus = new Set(prev);

      if (newOpenMenus.has(menuId)) {
        // newOpenMenus.delete(menuId); // Close if already open
      } else {
        // newOpenMenus.clear(); // Close all others
        newOpenMenus.add(menuId); // Open the new one
      }

      return new Set(newOpenMenus); // Return a new Set to trigger re-render
    });
  }, []);

  {/*//////////////////////////////////////////////////// Menu Item ///////////////////////////////////////////////// */ }


  const renderMenu = (menus: any[], level = 0) => {

    return openlogo ? (
      <Box
        sx={{

          position: "relative",
          overflowY: "overflow",
          maxHeight: "calc(100vh - 64vh)",
          "&::-webkit-scrollbar": {
            width: { xs: "0.125rem", sm: "0.1875rem", md: "0.25rem" },
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "white",
            borderRadius: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "white",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#f1f1f1",
          },
          scrollbarWidth: "bold",
          scrollbarColor: "#888",
        }}
      >
        {menus.map((menu: any, index: number) => (
          <React.Fragment key={menu.menuId}>
            {/* Parent Menu List */}
            <List sx={{ paddingY: 0, margin: 0 }}>
              <ListItem
                sx={{
                  // position:'relative',
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingLeft: `${level * 0.5}rem`,
                  paddingY: 1,
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "#f8f9fa" },
                  borderRadius: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
                  minHeight: 36,
                  transition: "background 0.3s ease-in-out",
                }}
                onClick={() => handleMenuClick(menu)}
              >
                {/* Left Section: Icon + Menu Name */}
                <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1, marginLeft: "2vh" }}>
                  <ListItemIcon
                    sx={{
                      minWidth: 32,
                      justifyContent: "center",
                      color: activeMenu === menu.menuId ? "#FF0000" : "#333",
                      fontWeight: 600,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMenu(menu.menuId);
                    }}
                  >
                    {menu.children?.length ? (
                      openMenus.has(menu.menuId) ? (
                        <FaRegFolderOpen style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: { xs: "1.125rem", sm: "1.25rem", md: "1.375rem" } }} />
                      ) : (
                        <FolderIcon style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: { xs: "1.125rem", sm: "1.25rem", md: "1.375rem" } }} />
                      )
                    ) : (
                      <DescriptionIcon style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: { xs: "1.125rem", sm: "1.25rem", md: "1.375rem" } }} />
                    )}
                  </ListItemIcon>

                  {/* Tooltip for full menu name */}
                  <Tooltip title={menu.menuName} arrow>
                    <ListItemText
                      primary={menu.menuName}
                      sx={{
                        fontWeight: level === 0 ? "bold" : "normal",
                        fontSize: `${level === 0 ? "0.8125rem" : "0.6875rem"}`,
                        color: activeMenu === menu.menuId ? "#FF0000" : "#333",
                        transition: "color 0.2s ease-in-out",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                      }}
                    />
                  </Tooltip>
                </Box>

                {/* Right Section: Caret for Expand/Collapse */}
                {menu.children?.length ? (
                  <ListItemIcon
                    sx={{
                      pr: { xs: "1rem", sm: "1.125rem", md: "1.25rem" },
                      minWidth: { xs: "2rem", sm: "2.25rem", md: "2.5rem" },
                      justifyContent: "flex-end",
                      cursor: "pointer",
                      color: "#42AEEE",
                      transition: "transform 0.3s ease-in-out",
                    }}
                    onClick={(e: any) => {
                      e.stopPropagation();
                      toggleMenu(menu.menuId);
                    }}
                  >
                    {openMenus.has(menu.menuId) ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                  </ListItemIcon>
                ) : null}
              </ListItem>
            </List>

            {/* Submenu rendering */}

            {openMenus.has(menu.menuId) && menu.children?.length ? (
              <List sx={{
                backgroundColor: "inherit",
                paddingY: 0,
                margin: 0,
                overflow: "auto",
                maxHeight: { xs: "18.75rem", sm: "20rem", md: "22.5rem" },
                "&::-webkit-scrollbar": {
                  width: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#b0b0b0", // Soft gray for a premium look
                  borderRadius: "50%", // More curve for aesthetics
                  border: { xs: "0.125rem solid transparent", sm: "0.15rem solid transparent", md: "0.175rem solid transparent" }, // Smooth blending
                  backgroundClip: "padding-box", // Ensures only thumb is visible
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  backgroundColor: "#888", // Slightly darker on hover for interactivity
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "transparent", // Completely hidden track
                },
                scrollbarWidth: "thin", // Firefox-specific styling
                scrollbarColor: "#b0b0b0 transparent", // Thumb visible, track hidden
              }}>
                {renderMenu(menu.children, level + 1)}
              </List>
            ) : null}

            {/* Divider only for parent menu items */}
            {index < menus.length - 1 && level === 0 && (
              <Divider sx={{
                // marginY:"", 
                backgroundColor: "#ccc"
              }} />
            )}
          </React.Fragment>
        ))}
      </Box>
    ) : null;
  };



  // {openlogo ? renderMenu(menus) :<Box sx={{padding:0}}></Box>}

  const backgroundStyle = {
    background: "linear-gradient(45deg, #fff, #f0f)",
    backgroundSize: "400% 400%",
  };

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setMenuOpen(true);
    setHomeColor("inherit");
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMenuOpen(false);
  };

  const routeChangeHome = () => {
    navigate("/home");
  };

  const Logout = async () => {
    await api.get("Auth/Logout")
    localStorage.setItem("loginSuccessStatus", "false");
    localStorage.setItem("isLoggedIn", "false");
    dispatch(removeAuthData());
    dispatch(removeLoggedInUser());

    navigate("/")
  };

  const { i18n } = useTranslation();

  const changeLanguage = (language: any) => {
    i18n.changeLanguage(language);
    localStorage.setItem("preferredLanguage", language);
  };

  const currentLanguage = localStorage.getItem("preferredLanguage");
  const newLanguage = currentLanguage === "hi" ? "English" : "हिंदी";

  const userDetail = [userData] || [];

  const getImageForFirstName = (firsT_NAME: any, middlE_NAME: any, suR_NAME: any) => {
    const firstLetter = firsT_NAME ? firsT_NAME.charAt(0).toUpperCase() : "FirstName";
    const secondLetter = middlE_NAME ? middlE_NAME.charAt(0).toUpperCase() : "";
    const thirdLetter = suR_NAME ? suR_NAME.charAt(0).toUpperCase() : "";
    return `${firstLetter}${secondLetter}${thirdLetter}`;
  };

  const getGenderText = (gendeR_ID: any) => {
    switch (gendeR_ID) {
      case 1: return "Male";
      case 2: return "Female";
      case 3: return "Other";
      default: return "Unknown";
    }
  };

  const handleMyProfileClick = () => {
    setProfileDrawerOpen(!profileDrawerOpen);
  };

  const currentPathname = window.location.pathname;
  const segments = currentPathname.split("/").filter(Boolean);

  const [showThemeMenu, setShowThemeMenu] = React.useState(false);
  const [selectedTheme, setSelectedTheme] = React.useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : themes[0]["name"];
  });

  React.useEffect(() => {
    document.body.className = selectedTheme;
    localStorage.setItem("theme", selectedTheme);
  }, [selectedTheme]);

  const handleThemeChange = (theme: any) => {
    setSelectedTheme(theme);
    setShowThemeMenu(false);
  };

  const headerColor1 = `var(--header-background)`;
  const drawerStyles = `var(--drawer-background)`;

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed" open={open}>
        <Toolbar
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: `var(--header-background1)`,
            color: `var(--header-color1)`,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              pt: { xs: "0.625rem", sm: "0.75rem", md: "1rem" },
              pb: { xs: "0.625rem", sm: "0.75rem", md: "1rem" }
            }}
          >
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              sx={{ ...(open && { display: "none" }) }}
            >
              <MenuIcon fontSize="large" />
            </IconButton>
            {!openlogo && <img src={logo} width={60} height={60} />}
          </Box>

          <Box

            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: { xs: "5vh", sm: "8vh", md: "8vh", lg: "10vh" },
              // width: { xs: "90%", sm: "80%", md: "70%", lg: "60%" },
              textAlign: "center",
              padding: { xs: "1rem", sm: "2rem", md: "3rem" },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: ".5rem", sm: "1.5rem", md: "2rem", lg: "2.5rem" },
                fontWeight: "bold",
                textTransform: "uppercase",
                letterSpacing: ".01rem",

              }}
            >
              Vehicle Tracking System
            </Typography>
          </Box>
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? "account-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
          >
            <Avatar sx={{ width: 40, height: 40 }} />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            id="account-menu"
            open={menuOpen}
            onClick={handleClose}
            PaperProps={{
              elevation: 0,
              sx: {
                backgroundColor: `var(--menu-background)`,
                color: `var(--menu-color)`,
                overflow: "auto",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                paddingX: "10px",
                mt: 1.5,
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <MenuItem>
              <ListItemIcon>
                <MdPerson {...iconStyle} />
              </ListItemIcon>
              Guest
            </MenuItem>
            <MenuItem onClick={handleMyProfileClick}>
              <ListItemIcon>
                <MdAccountCircle {...iconStyle} />
              </ListItemIcon>
              My Profile
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                localStorage.getItem("preferredLanguage") === "hi"
                  ? changeLanguage("en")
                  : changeLanguage("hi");
              }}
            >
              <ListItemIcon>
                <MdTranslate size={24} />
              </ListItemIcon>
              Translate -- {newLanguage}
            </MenuItem>
            <MenuItem>
              <ListItemIcon>
                <MdSettings size={24} />
              </ListItemIcon>
              Settings
            </MenuItem>
            <MenuItem onClick={() => setShowThemeMenu(!showThemeMenu)}>
              <ListItemIcon>
                <MdColorLens size={24} />
              </ListItemIcon>
              Select Theme
            </MenuItem>
            <MenuItem
              onClick={() => window.open("/help/HelpDesk", "_blank")}
            >
              <ListItemIcon>
                <MdHelp size={24} />
              </ListItemIcon>
              Help Desk
            </MenuItem>
            <Divider />
            <MenuItem onClick={Logout}>
              <ListItemIcon>
                <MdExitToApp color="red" size={24} />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>



        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: headerColor1,
            borderBottomRightRadius: "1rem",
            height: '3.5vh',
            padding: "0.5rem 0.625rem",

          }}
        >

          {/* Breadcrumbs */}
          <Breadcrumbs
            aria-label="breadcrumb"
            sx={{
              color: "#fff",
              pl: { xs: "0.5rem", sm: "1rem", md: "2rem" },
              display: "flex",
              alignItems: "center",
              flexWrap: "nowrap", // Prevents wrapping to a new line
            }}
          >
            {/* Home Link */}
            <Link
              underline="hover"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                cursor: "pointer",
                color: "inherit",
              }}
              onClick={routeChangeHome}
            >
              <HomeIcon sx={{ ml: 1, mr: 1 }} fontSize="inherit" />
              Home
            </Link>

            {/* Dynamic Breadcrumb Segments */}
            {segments.slice(1).map((segment, index) => {
              const formattedSegment =
                segment.charAt(0).toUpperCase() + segment.slice(1); // Capitalizing first letter
              const isLast = index === segments.length - 2; // Corrected last segment detection
              const hrefPath = `/${segments.slice(0, index + 2).join("/")}`;

              return (
                <Typography
                  key={index + segment}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "#fff",
                  }}
                >
                  {/* Separator */}
                  <span style={{ margin: "0 5px" }}>/</span>

                  {/* Breadcrumb Item */}
                  {isLast ? (
                    <span>{formattedSegment}</span>
                  ) : (
                    <Link
                      underline="hover"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                      href={hrefPath} // Ensures correct navigation path
                    >
                      {formattedSegment}
                    </Link>
                  )}
                </Typography>
              );
            })}
          </Breadcrumbs>




          <Box>
            <TimeDateDisplay />
          </Box>
        </Box>
      </AppBar>
      <Drawer
        variant="permanent"
        open={open}
        PaperProps={{
          sx: {
            backgroundColor: drawerStyles,
            color: `var(--drawer-color)`,
            overflowY: "auto",
            "&::-webkit-scrollbar": { display: "none" },
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          },
        }}
      >
        <DrawerHeader>
          <Stack sx={{ width: "100%", height: "16vh" }} direction="row" justifyContent="center">
            {openlogo ? (
              <Box sx={{ mt: { xs: "0.5rem", sm: "1rem", md: "1.5rem", lg: "2rem" } }}>
                <img src={loged} width={100} height={100} />
              </Box>
            ) : (
              <Box sx={{ padding: 0 }}></Box>
            )}
          </Stack>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        {openlogo && (
          <Paper
            component="form"
            sx={{
              m: { xs: "0.25rem", sm: "0.5rem", md: "0.75rem" },
              p: { xs: "0rem 0.125rem", sm: "0rem 0.25rem", md: "0rem 0.5rem" },
              display: "flex",
              alignItems: "center",
            }}
          >
            <Autocomplete
              freeSolo
              fullWidth
              size="small"
              options={allMenuNames}
              onChange={handleAutocompleteChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Search Menu"
                  variant="outlined"
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                  onChange={handleSearchInputChange}
                />
              )}
            />
          </Paper>
        )}
        <Divider />
        <List sx={{ padding: 0 }}>
          <ListItem
            disablePadding
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 0,
              "&:hover": { cursor: "pointer", backgroundColor: "inherit" },
            }}
          >
            <ListItemButton
              sx={{ justifyContent: open ? "initial" : "center", px: 4.5, backgroundColor: "inherit" }}
              onClick={() => {
                routeChangeHome();
                setHomeColor("#FF0000");
              }}
            >
              <ListItemIcon
                sx={{ minWidth: 0, mr: open ? 1 : "auto", justifyContent: "center", color: homeColor }}
              >
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Home" sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        </List>
        {renderMenu(filteredItems)}
      </Drawer>

      {/* Settings */}

      <Dialog
        open={showThemeMenu}
        onClose={() => setShowThemeMenu(false)}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "0.75rem",
            width: "22.5rem",
            padding: "0.625rem",
            background: "linear-gradient(to bottom, #e0f2ff, #ffffff)",
          },
        }}
      >
        {/* Dialog Title */}
        <DialogTitle
          sx={{
            fontWeight: 600,
            textAlign: "center",
            fontSize: "1.125rem",
            color: "#0a66c2",
          }}

        >
          Select a Theme
        </DialogTitle>

        <DialogContent>
          <List>
            {themes.map((theme, index) => (
              <div key={theme.name}>
                <ListItem
                  button
                  onClick={() => handleThemeChange(theme.name)}
                  selected={selectedTheme === theme.name}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    borderRadius: { xs: "0.25rem", sm: "0.5rem", md: "0.75rem", lg: "1rem" },
                    transition: "all 0.3s ease-in-out",
                    py: { xs: "0.5rem", sm: "0.625rem", md: "0.75rem", lg: "1rem" },
                    backgroundColor: selectedTheme === theme.name ? "#e8f0fe" : "transparent",
                    "&:hover": {
                      backgroundColor: "#f3f2ef",
                      transform: "scale(1.02)",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "#d0e1fc",
                      color: "#0a66c2",
                      fontWeight: 600,
                      "&:hover": {
                        backgroundColor: "#c0d8fc",
                      },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: selectedTheme === theme.name ? "#0a66c2" : "#6b6b6b" }}>
                    {theme.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={theme.name}
                    sx={{
                      fontSize: { xs: "0.875rem", sm: "1rem", md: "1.125rem" },
                      fontWeight: 500
                    }}
                  />
                </ListItem>

                {/* Add Divider Except for Last Item */}
                {index !== themes.length - 1 && <Divider />}
              </div>
            ))}
          </List>
        </DialogContent>

        {/* Dialog Actions */}
        <DialogActions sx={{ justifyContent: "center", pb: { xs: "0.75rem", sm: "1rem", md: "1.25rem" }, }}>
          <Button
            onClick={() => setShowThemeMenu(false)}
            variant="contained"
            sx={{
              background: "linear-gradient(to right, #0a66c2, #004182)",
              color: "#fff",
              textTransform: "none",
              fontWeight: 600,
              px: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
              borderRadius: { xs: "0.5rem", sm: "0.625rem", md: "0.75rem" },
              "&:hover": { background: "#004182" },
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
      {/* User Details */}

      <SwipeableDrawer
        anchor="left"
        open={profileDrawerOpen}
        onClose={() => setProfileDrawerOpen(false)}
        sx={{ zIndex: 1300 }}
      >
        <Box
          sx={{
            width: 340,
            minHeight: "100vh",
            background: "linear-gradient(to bottom, #2196F3, #E3F2FD)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
          }}
          role="presentation"
        >
          <Box
            sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}
          >
            <Typography variant="h6" fontWeight="bold" color="black">
              User Details
            </Typography>
            <IconButton onClick={() => setProfileDrawerOpen(false)} sx={{ color: "black" }}>
              <CloseIcon />
            </IconButton>
          </Box>
          {(userDetail.length > 0 ? userDetail : [{
            firsT_NAME: "Guest",
            middlE_NAME: "",
            suR_NAME: "User",
            logiN_NAME: "guest_user",
            rolename: "Viewer",
            dob: "2000-01-01",
            gendeR_ID: 1,
            cuR_MOBILE: "0000000000",
            email: "guest@example.com",
            iS_ACTIVE: false,
          }]).map((user, index) => (
            
            <Box key={index * 20} sx={{ textAlign: "center", width: "100%" }}>
              <Avatar sx={{ width: 90, height: 90, bgcolor: "primary.main", mx: "auto", fontSize: 24 }}>
                {user?.EmpName?.charAt(0).toUpperCase()}
              </Avatar>
              <Typography variant="h6" sx={{ mt: 1, fontWeight: "500", color: "black" }}>
                {`${user?.EmpName}`.trim() || "Guest User"}
              </Typography>
              <Typography variant="body2" color="black">
                {userLoginDetails.roles[0] || "Viewer"}
              </Typography>
              <Divider sx={{ my: 2, bgcolor: "black", width: "100%" }} />
              <Box sx={{ width: "100%" }}>
                {[
                  { icon: <MdPerson size={20} />, label: "Login Name", value: userLoginDetails?.userName || "Guest User" },
                  { icon: <MdWork size={20} />, label: "Role", value: userLoginDetails?.roles[0]  || "Viewer" },
                  { icon: <MdCake size={20} />, label: "Date of Birth", value: user?.EmpDob ? dayjs(user.EmpDob).format("YYYY-MM-DD") : "Unknown" },
                  { icon: <MdWc size={20} />, label: "Gender", value: user?.Gender  || "Unknown" },
                  { icon: <MdCall size={20} />, label: "Mobile", value: user?.EmpMobileNo || "0000000000" },
                  { icon: <MdEmail size={20} />, label: "Email", value: user?.Email || "guest@example.com" },
                ].map((info, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: "rgba(255, 255, 255, 0.6)",
                      p: 1.5,
                      borderRadius: { xs: "0.5rem", sm: "0.625rem", md: "0.75rem" },
                      my: 0.5,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      {React.cloneElement(info.icon, { color: "black" })}
                      <Typography sx={{ fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" }, fontWeight: "500", color: "black" }}>
                        {info.label}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" }, fontWeight: "500", color: "black" }}>
                      {info.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Divider sx={{ my: 2, bgcolor: "black", width: "100%" }} />
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mt: 2, color: "black" }}>
                <Typography sx={{ fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" }, fontWeight: "500" }}>Account Status:</Typography>
                {user?.EmpStatus ? <MdCheckCircle color="green" size={24} /> : <MdCancel color="red" size={24} />}
              </Box>
            </Box>
          ))}
        </Box>
      </SwipeableDrawer>
    </Box>
  );
}