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
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import {
  Avatar,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  Skeleton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import CloseIcon from "@mui/icons-material/Close";
import dayjs from "dayjs";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import FolderIcon from "@mui/icons-material/Folder";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import Paper from "@mui/material/Paper";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import {
  Button,
  TextField,
} from "@mui/material";
import {
  Brightness5,
  Brightness4,
  Waves,
  WbSunny,
  Forest,
  Flag,
} from "@mui/icons-material";
import api from "../../utils/Url";
import { getApiErrorMessage } from "../../api/errorMessage";
import { FaRegFolderOpen } from "react-icons/fa6";
import DescriptionIcon from '@mui/icons-material/Description';
import { Tooltip } from '@mui/material';
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { removeAuthData, removeLoggedInUser, removeSaasLoginToken } from "../../redux/features/authSlice";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import DrawerMenu from "../sidebarMenuItemDesktop/DrawerMenu";
import LiveHomePickup from "../LiveHomePickup/LiveHomePickup";
import NotificationCenter from "../layout/NotificationCenter";
import { useAppBranding } from "../../hooks/useAppBranding";
import { resetTenantBranding } from "../../redux/features/tenantBrandingSlice";
import { BrandLogoOrInitial } from "./BrandLogoOrInitial";
import {
  getInitialSidebarExpandedForPaint,
  getSidebarNarrowFromWindow,
  readDesktopSidebarExpanded,
  writeDesktopSidebarExpanded,
  sidebarNarrowMql,
} from "../../config/layoutBreakpoints";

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
    return { text: "Good Evening", color: "#FFDAB9", icon: <NightsStayIcon sx={{ color: 'white' }} /> };
  }
};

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
        flexDirection: 'row',
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 3,
        // padding: { xs: "0.5rem", sm: "0.9375rem" },
        textAlign: "right",
        // width: "100%",
        flexWrap: "wrap",
        // backgroundColor:'yellow'
      }}
    >

      <Box sx={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
        <Typography
          sx={{
            // fontStyle:"italic",
            display: 'flex',
            flexDirection: 'row',
            fontSize: { xs: "0", md: "16px" },
            color: greeting.color,
            // minWidth: { xs: "10rem", sm: "11.25rem", md: "12.5rem" },
            textAlign: "right",
            // display: "flex",
            alignItems: "center",
            // gap: 0.5,
            fontWeight: 500,

          }}
        >
          {greeting.icon} {greeting.text}
        </Typography>
      </Box>


      <Stack>
        <Typography
          sx={{
            // fontStyle:'italic',
            fontSize: { xs: "0", lg: "16px" },
            color: "white",
            // minWidth: { xs: "8px", sm: "9px", md: "10px" },
            textAlign: "right",
            fontFamily: "monospace",
            fontWeight: 500,
            width: "12 0px",
            whiteSpace: "nowrap",
          }}
        >
          Time:  {date.toLocaleTimeString()}
        </Typography>
      </Stack>


      <Box>
        <Typography
          sx={{
            fontSize: { xs: "12px", lg: "16px" },
            color: "white",
            // minWidth: { xs: "6.25rem", sm: "7.5rem", md: "8.75rem" },
            textAlign: "right",
            fontFamily: "monospace",
            fontWeight: 500,
            marginRight: '20px'

          }}
        >
          Date: {formattedDate}
        </Typography>
      </Box>
    </Box>
  );
});

export default function MiniDrawer({ items }: any) {
  const theme = useTheme();
  const [open, setOpen] = React.useState(getInitialSidebarExpandedForPaint);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openlogo, setOpenlogo] = React.useState(getInitialSidebarExpandedForPaint);
  const [homeColor, setHomeColor] = React.useState("inherit");
  const { t } = useTranslation();
  const iconStyle = { color: "#42aeee", size: 24, fontSize: "24px" };
  const [searchValue, setSearchValue] = React.useState("");
  const [filteredItems, setFilteredItems] = React.useState<any[]>(items);
  const [activeMenu, setActiveMenu] = React.useState<number | null>(null);
  // Track open menus by level using an object
  const [openMenusByLevel, setOpenMenusByLevel] = React.useState<{ [key: number]: number | null }>({});

  const [isLoading, setIsLoading] = React.useState(true); // for rendering on sidebar left side

  const userData = useSelector((state: any) => state?.authSlice?.loggedInUser);
  const userLoginDetails = useSelector((state: any) => state?.authSlice?.authUserData?.data?.userDetail);
  const saasRole = useSelector((s: RootState) => s.authSlice?.saasLoginToken?.role as string | undefined);
  const branding = useAppBranding();

  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);

  const handleMobileDrawerOpen = () => {
    setMobileDrawerOpen(true);
  };

  const handleMobileDrawerClose = () => {
    setMobileDrawerOpen(false);
  };

  const isNarrow = useMediaQuery(sidebarNarrowMql, {
    defaultMatches:
      typeof window !== "undefined" ? getSidebarNarrowFromWindow() : false,
  });

  React.useLayoutEffect(() => {
    if (isNarrow) {
      setOpen(false);
      setOpenlogo(false);
    } else {
      const expanded = readDesktopSidebarExpanded();
      setOpen(expanded);
      setOpenlogo(expanded);
    }
  }, [isNarrow]);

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

  const handleNavigation = React.useCallback(
    (path: string) => {
      navigate(path);
      if (isNarrow) {
        setMobileDrawerOpen(false);
      }
    },
    [navigate, isNarrow]
  );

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

  const setExpanded = React.useCallback(
    (expanded: boolean) => {
      setOpen(expanded);
      setOpenlogo(expanded);
      if (!isNarrow) {
        writeDesktopSidebarExpanded(expanded);
      }
    },
    [isNarrow]
  );

  const handleDrawerOpen = () => {
    setExpanded(true);
  };

  const handleDrawerClose = () => {
    setExpanded(false);
  };

  const handleMenuClick = (menu: any, level: number) => {
    setActiveMenu(menu.menuId);
    if (menu.children && menu.children.length > 0) {
      toggleMenu(menu.menuId, level);
    } else if (menu.path) {
      navigate(menu.path);
      if (isNarrow) {
        setMobileDrawerOpen(false);
      }
    }
  };

  const toggleMenu = (menuId: number, level: number) => {
    setOpenMenusByLevel((prev) => {
      const newOpenMenus = { ...prev };
      // Toggle the menu at the current level; if it's already open, close it (set to null)
      newOpenMenus[level] = newOpenMenus[level] === menuId ? null : menuId;
      // Preserve open states at deeper levels (don’t close nested children unintentionally)
      return newOpenMenus;
    });
  };

  // const menus = useSelector((state: any)=> state?.authUserData?.data?.permissions)

  const renderMenu = (menus: any[], level = 0) => {
    const isCompactViewport = typeof window !== "undefined" && window.innerWidth < 600;
    return (openlogo || isCompactViewport) ? (

      <Box

        sx={{

          // overflowY: "hidden",
          overflowX: 'hidden',
          paddingBottom: "2vh",
          "&::-webkit-scrollbar": {
            width: { xs: "0.125rem", sm: "0.1875rem", md: "0.25rem" },
            backgroundColor: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "white",
            borderRadius: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#f1f1f1",
          },
          scrollbarWidth: "thin",
          scrollbarColor: "#888 #f1f1f1",
        }}
      >{!isLoading ? (
        menus.map((menu: any, index: number) => (
          <React.Fragment key={menu.menuId}>
            <List sx={{ paddingY: 0, margin: 0 }}>
              <ListItem
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingLeft: `${level * 0.5}rem`,
                  paddingY: 1,
                  cursor: "pointer",
                  borderRadius: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
                  minHeight: 36,
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    backgroundColor: "#f8f9fa",
                    transform: "scale(1.02)", // Slight scale effect on hover
                  },
                }}
                onClick={() => handleMenuClick(menu, level)}
              >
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
                      toggleMenu(menu.menuId, level);
                    }}
                  >
                    {menu.children?.length ? (
                      openMenusByLevel[level] === menu.menuId ? (
                        <FaRegFolderOpen style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: "1.375rem" }} />
                      ) : (
                        <FolderIcon style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: "1.375rem" }} />
                      )
                    ) : (
                      <DescriptionIcon style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: "1.375rem" }} />
                    )}
                  </ListItemIcon>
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
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMenu(menu.menuId, level);
                    }}
                  >
                    {openMenusByLevel[level] === menu.menuId ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                  </ListItemIcon>
                ) : null}
              </ListItem>
            </List>
            <AnimatePresence>
              {openMenusByLevel[level] === menu.menuId && menu.children?.length ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <List
                    sx={{
                      backgroundColor: "inherit",
                      paddingY: 0,
                      margin: 0,
                      overflowY: "auto",
                      overflowX: "hidden",
                      maxHeight: { xs: "18.75rem", sm: "20rem", md: "22.5rem" },
                      "&::-webkit-scrollbar": {
                        width: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
                      },
                      "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "transparent",
                      },
                      "&::-webkit-scrollbar-thumb:hover": {
                        backgroundColor: "transparent",
                      },
                      "&::-webkit-scrollbar-track": {
                        backgroundColor: "transparent",
                      },
                      scrollbarWidth: "none",
                      scrollbarColor: "transparent transparent",
                    }}
                  >
                    {renderMenu(menu.children, level + 1)}
                  </List>
                </motion.div>
              ) : null}
            </AnimatePresence>
            {index < menus.length - 1 && level === 0 && <Divider sx={{ backgroundColor: "#ccc" }} />}
          </React.Fragment>
        ))
      ) : (
        Array.from({ length: 7 }).map((_, index) => (
          <List key={index} sx={{ paddingY: 0, margin: 0 }}>
            <ListItem
              sx={{
                display: "flex",
                alignItems: "center",
                paddingY: 1,
                cursor: "pointer",
                borderRadius: { xs: "0.375rem", sm: "0.5rem", md: "0.625rem" },
                minHeight: 36,
              }}
            >
              <Skeleton variant="circular" width={32} height={32} />
              <Skeleton variant="text" width="60%" height={20} sx={{ marginLeft: "2vh" }} />
            </ListItem>
          </List>
        ))
      )}

      </Box>

    ) : null
  };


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
    if (isNarrow) {
      setMobileDrawerOpen(false);
    }
  };

  const Logout = async () => {
    try {
      const response = await api.post("/v2/auth/logout");
      const body = response?.data;
      if (body && body.isSuccess === false) {
        return toast.error(body?.message || "Logout failed");
      }
      localStorage.setItem("loginSuccessStatus", "false");
      localStorage.setItem("isLoggedIn", "false");
      sessionStorage.clear();
      dispatch(removeAuthData());
      dispatch(removeLoggedInUser());
      dispatch(removeSaasLoginToken());
      dispatch(resetTenantBranding());
      navigate(body?.data?.navigateTo ?? "/login", { replace: true });
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Logout failed"));
    }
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

  React.useEffect(() => {
    setFilteredItems(items || []);
  }, [items]);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // React.useEffect(()=>{
  //   console.log("i am rerendered beacuse items permission chnaged")
  // },[filteredItems, openlogo])

  const handleThemeChange = (theme: any) => {
    setSelectedTheme(theme);
    setShowThemeMenu(false);
  };

  const headerColor1 = `var(--header-background)`;
  const drawerStyles = `var(--drawer-background)`;

  return (
    <Box >

      {/* Header */}

      <AppBar
        position="fixed"
        open={open}
        sx={{
          width: isNarrow ? '100%' : open ? `calc(100% - 280px)` : '100%',
          ml: isNarrow ? 0 : open ? `280px` : 0,
        }}
      >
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
              // pt: { xs: "0.625rem", sm: "0.75rem", md: "1rem" },
              // pb: { xs: "0.625rem", sm: "0.75rem", md: "1rem" },
            }}
          >

            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={isNarrow ? handleMobileDrawerOpen : handleDrawerOpen}
              edge="start"
              sx={{
                ml: 1,
                ...(open && !isNarrow && { display: 'none' }),
              }}
            >
              {isNarrow ? (
                <MenuIcon fontSize="large" />
              ) : (
                <ChevronRightIcon fontSize="large" />
              )}
            </IconButton>

            {!openlogo && (
              <Box
                sx={{
                  transition: "transform 0.3s ease-in-out",
                  cursor: "pointer",
                  "&:hover": { transform: "scale(1.1)" },
                }}
              >
                <BrandLogoOrInitial
                  logoSrc={branding.logoSrc}
                  companyName={branding.companyName}
                  isSuperAdmin={branding.isSuperAdmin}
                  accentColor={branding.primaryColor}
                  width={60}
                  height={60}
                />
              </Box>
            )}

          </Box>


          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              height: { xs: "10vh", sm: "12vh", md: "14vh", lg: "16vh" },
              textAlign: "center",
              padding: { xs: "1rem", sm: "2rem", md: "3rem" },
            }}
          >
            {isLoading ? (
              <Stack spacing={1} alignItems="center">
                {/* Text Skeleton (Like LinkedIn Name & Headline) */}
                <Skeleton
                  variant="rectangular"
                  width={480}
                  height={30}
                  sx={{ bgcolor: "rgba(255, 255, 255, 0.2)", borderRadius: "4px" }}
                />
                <Skeleton
                  variant="rectangular"
                  width={120}
                  height={16}
                  sx={{ bgcolor: "rgba(255, 255, 255, 0.2)", borderRadius: "4px" }}
                />
              </Stack>
            ) : (
              <Fade in={!isLoading} timeout={600}>
                <Typography
                  sx={{
                    fontFamily: "WorkSans",
                    fontSize: { xs: "1rem", sm: "1.5rem", md: "2rem", lg: "3rem" },
                    fontWeight: "700",
                    color: "white",
                    letterSpacing: "0.05rem",
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  {branding.companyName}
                </Typography>
              </Fade>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <NotificationCenter isMobile={isNarrow} />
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
          </Box>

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
              {(userData?.EmpName) || "Guest"}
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
            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/account/subscription");
              }}
            >
              <ListItemIcon>
                <MdSettings size={24} />
              </ListItemIcon>
              Plans & billing
            </MenuItem>
            {saasRole === "Admin" && (
              <MenuItem
                onClick={() => {
                  handleClose();
                  navigate("/account/branding");
                }}
              >
                <ListItemIcon>
                  <PaletteOutlinedIcon fontSize="small" />
                </ListItemIcon>
                Company branding
              </MenuItem>
            )}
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
            // height: { xs: "5vh", sm: "4.5vh", md: "3.5vh" }, // Responsive height
            // padding: { xs: "0.3rem 0.5rem", sm: "0.5rem 0.625rem" }, // Responsive padding
          }}
        >
          {/* Breadcrumbs */}
          <Box sx={{ flexShrink: 1, whiteSpace: "nowrap" }}>
            <Breadcrumbs
              aria-label="breadcrumb"
              sx={{
                color: "#fff",
                pl: { xs: "0rem", lg: "2rem" },
                display: "flex",
                alignItems: "center",
                flexWrap: "nowrap",
                fontSize: { xs: "0", lg: "1rem" },
              }}
            >
              {/* Home Link */}
              <Link
                underline="none"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  cursor: "pointer",
                  color: "inherit",
                  fontSize: "inherit",
                }}
                onClick={routeChangeHome}
              >
                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                  <Box><HomeIcon sx={{ fontSize: { xs: "0", lg: "15px" } }} /></Box>
                  <Box> <Typography sx={{ fontSize: { xs: "0", lg: "15px" } }} >Home</Typography></Box>
                </Box>
              </Link>

              {/* Dynamic Breadcrumbs */}
              {segments && segments.slice(1).map((segment, index) => {
                const formattedSegment = segment.charAt(0).toUpperCase() + segment.slice(1);
                const isLast = index === segments.length - 2;
                const hrefPath = `/${segments.slice(1, index + 2).join("/")}`;

                return isLast ? (
                  <Typography
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      color: "#fff",
                      fontSize: "inherit",
                    }}
                  >
                    {formattedSegment}
                  </Typography>
                ) : (
                  <Link
                    key={index}
                    underline="none"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: "inherit",
                    }}
                  // onClick={() => handleNavigate(hrefPath)}
                  >
                    {formattedSegment}
                  </Link>
                );
              })}
            </Breadcrumbs>
          </Box>

          {/* Time & Date Display */}
          <Box sx={{ flexShrink: 1 }} >
            <TimeDateDisplay />
          </Box>
        </Box>


      </AppBar>


      <DrawerMenu
        isNarrow={isNarrow}
        open={mobileDrawerOpen}
        onClose={handleMobileDrawerClose}
        openlogo={openlogo}
        isLoading={isLoading}
        logoSrc={branding.logoSrc}
        companyName={branding.companyName}
        isSuperAdmin={branding.isSuperAdmin}
        accentColor={branding.primaryColor}
        allMenuNames={allMenuNames}
        homeColor={homeColor}
        handleDrawerClose={handleDrawerClose}
        handleAutocompleteChange={handleAutocompleteChange}
        handleSearchInputChange={handleSearchInputChange}
        routeChangeHome={routeChangeHome}
        setHomeColor={setHomeColor}
        renderMenu={renderMenu}
        filteredItems={filteredItems}
        drawerStyles={drawerStyles}
      />
      {/* Desktop / tablet ≥1024px: permanent mini drawer; &lt;1024: DrawerMenu + hamburger */}

      {!isNarrow && (
      <Drawer
        variant="permanent"
        open={open}
        PaperProps={{
          sx: {
            width: 240,
            flexShrink: 0,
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
          <Stack sx={{ width: "100%", height: "16vh", marginBottom: '2vh' }} direction="row" justifyContent="center">
            {openlogo ? (
              <Box sx={{ mt: { xs: "0.5rem", lg: "2rem" } }}>
                {!isLoading ? (
                  <BrandLogoOrInitial
                    logoSrc={branding.logoSrc}
                    companyName={branding.companyName}
                    isSuperAdmin={branding.isSuperAdmin}
                    accentColor={branding.primaryColor}
                    width={100}
                    height={100}
                  />
                ) : <Skeleton
                  variant="circular"
                  width={100}
                  height={100}

                />}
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
              m: { xs: "0.25rem", lg: "0.75rem" },
              // p: { xs: "0rem 1.125rem", sm: "1.225rem", md: "0rem 0.5rem" },
              display: "flex",
              alignItems: "center",
              marginTop: '2vh'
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

        <List sx={{ paddingX: 0.5 }}>

          {/* Live Button */}
          <ListItemButton
            onClick={() => {
              navigate("/pickups/kuda");
            }}
            sx={{ minHeight: 48 }}
          >
            <LiveHomePickup />
          </ListItemButton>

          {/* Home Button */}
          <ListItemButton
            sx={{ justifyContent: open ? "initial" : "center", backgroundColor: "inherit" }}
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

        </List>
        
        {renderMenu(filteredItems)}
      </Drawer>
      )}


      {/* for theme */}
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
                    sx={{ fontSize: { xs: "0.875rem", sm: "1rem", md: "1.125rem" }, fontWeight: 500 }}
                  />
                </ListItem>
                {index !== themes.length - 1 && <Divider />}
              </div>
            ))}
          </List>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: { xs: "0.75rem", sm: "1rem", md: "1.25rem" } }}>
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

      {/* User Info when click on profile */}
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
            background: "linear-gradient(to bottom, #1976D2, #BBDEFB)", // Darker blue for better contrast
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
          }}
          role="presentation"
        >
          {/* Header */}
          <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" fontWeight="bold" color="black">
              User Profile
            </Typography>
            <IconButton onClick={() => setProfileDrawerOpen(false)} sx={{ color: "black" }}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Default user data if none is available */}
          {(userDetail.length > 0 ? userDetail : [{
            firsT_NAME: "Guest",
            suR_NAME: "User",
            logiN_NAME: "guest_user",
            rolename: "Viewer",
            dob: "2000-01-01",
            gendeR_ID: 1,
            cuR_MOBILE: "0000000000",
            email: "guest@example.com",
            iS_ACTIVE: false,
          }]).map((user, index) => (
            <Box key={index} sx={{ textAlign: "center", width: "100%" }}>
              {/* Avatar */}
              <Avatar sx={{ width: 80, height: 80, bgcolor: "white", color: "primary.main", mx: "auto", fontSize: 24 }}>
                {user?.EmpName?.charAt(0).toUpperCase() || "G"}
              </Avatar>

              {/* User Name & Role */}
              <Typography variant="h6" sx={{ mt: 1, fontWeight: "600", color: "black" }}>
                {user?.EmpName?.trim() || "Guest User"}
              </Typography>
              <Typography variant="body2" sx={{ color: "black", opacity: 0.8 }}>
                {userLoginDetails?.roles?.[0] || "Viewer"}
              </Typography>

              <Divider sx={{ my: 2, bgcolor: "black", width: "100%" }} />

              {/* User Details */}
              <Box sx={{ width: "100%" }}>
                {[
                  { icon: <MdPerson size={20} />, label: "Login Name", value: userLoginDetails?.userName || "Guest User" },
                  { icon: <MdWork size={20} />, label: "Role", value: userLoginDetails?.roles?.[0] || "Viewer" },
                  { icon: <MdCake size={20} />, label: "Date of Birth", value: user?.EmpDob ? dayjs(user.EmpDob).format("YYYY-MM-DD") : "Unknown" },
                  { icon: <MdWc size={20} />, label: "Gender", value: user?.Gender || "Unknown" },
                  { icon: <MdCall size={20} />, label: "Mobile", value: user?.EmpMobileNo || "0000000000" },
                  { icon: <MdEmail size={20} />, label: "Email", value: user?.Email || "guest@example.com" },
                ].map((info, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: "rgba(255, 255, 255, 0.7)", // Light background for readability
                      p: 1.5,
                      borderRadius: "0.75rem",
                      my: 0.5,
                      backdropFilter: "blur(5px)",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      {React.cloneElement(info.icon, { color: "black" })}
                      <Typography sx={{ fontSize: "1rem", fontWeight: "500", color: "black" }}>
                        {info.label}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: "1rem", fontWeight: "500", color: "black" }}>
                      {info.value}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Divider sx={{ my: 2, bgcolor: "black", width: "100%" }} />

              {/* Account Status */}
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mt: 2 }}>
                <Typography sx={{ fontSize: "1rem", fontWeight: "500", color: "black" }}>
                  Account Status:
                </Typography>
                {user?.EmpStatus ? <MdCheckCircle color="green" size={24} /> : <MdCancel color="red" size={24} />}
              </Box>
            </Box>
          ))}
        </Box>
      </SwipeableDrawer>

    </Box>

  )
}