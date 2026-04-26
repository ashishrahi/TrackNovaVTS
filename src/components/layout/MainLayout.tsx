import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, Toolbar, useMediaQuery } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Draggable from "react-draggable";
import { toast } from "react-toastify";
// import loading from '../../components/Loading/Loading'

// Components
import Sidebar from "../common/Sidebar";
// import SidebarShimmerUI from "../common/SidebarShimmerUI";
import ChatBot from "../../pages/ChatBot/ChatBot";
import CookieConsent from "../../utils/CookieConsent";
import { useLoadTenantBranding } from "../../hooks/useLoadTenantBranding";
import { useAppBranding } from "../../hooks/useAppBranding";
import { APP_TITLE, getBrandedAppTitle } from "../../config/brand";

// Utilities and configs
import api from "../../utils/Url";
import sizeConfigs from "../../configs/sizeConfigs";
import { loggedInUserData, removeLoggedInUser } from "../../redux/features/authSlice";
import { getSidebarNarrowFromWindow, sidebarNarrowMql } from "../../config/layoutBreakpoints";

// Assets
import ChatBotIcon from "../../assets/images/chatBot1.png";
import "../common/ThemeStyle.css";
// import { MainShimmerUi } from "../shimmerUi";
const MainLayout = () => {
  useLoadTenantBranding();
  const { companyName, isSuperAdmin } = useAppBranding();
  const isSidebarNarrow = useMediaQuery(sidebarNarrowMql, {
    defaultMatches:
      typeof window !== "undefined" ? getSidebarNarrowFromWindow() : false,
  });
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State management
  const [menuItems, setMenuItems] = useState<any>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);
  

  // Redux selectors
  const permissions = useSelector((state: any) =>
    state?.authSlice?.authUserData?.data?.permissions
  );

  const loginSuccessStatus = useSelector((state: any) =>
    state?.authSlice?.authUserData?.isSuccess
  );

  // const navigateToWhenRefresh = useSelector((state: any) => state.authSlice.authUserData?.navigateTo);
  // const navigateToWhenFirstLogin = useSelector((state:RootState) => state.authSlice.saasLoginToken.navigateTo);

  const storedPermissions = permissions?.filter((perm: any) => perm.isView === true);

  // Menu hierarchy builder function
  const buildMenuHierarchy = (permissions: any[]) => {
    if (!permissions || permissions.length === 0) return [];

    const menuMap = new Map<number, any>();

    // Map all menu items
    permissions.forEach((perm: any) => {
      menuMap.set(perm.menuId, {
        menuId: perm.menuId,
        parentId: perm.parentId,
        menuName: perm.menuName,
        path: "",
        children: [],
      });
    });

    let rootMenus: any[] = [];

    // Build parent-child relationships
    menuMap.forEach((menu) => {
      if (menu.parentId === null || menu.parentId === undefined) {
        rootMenus.push(menu);
      } else {
        const parentMenu = menuMap.get(menu.parentId);
        if (parentMenu) {
          parentMenu.children.push(menu);
        }
      }
    });

    // Define priority order for parent menus
    const parentMenuOrder = [
      "Admin",
      "Vehicle Management",
      "Employee Info",
      "Email System",
      "Reports",
      "Help",
      
    ];

    // Filter and sort root menus by predefined order
    rootMenus = rootMenus.filter((menu) =>
      permissions.some((perm) => perm.menuName === menu.menuName)
    );

    rootMenus.sort((a, b) => {
      const indexA = parentMenuOrder.indexOf(a.menuName);
      const indexB = parentMenuOrder.indexOf(b.menuName);
      return indexA - indexB;
    });

    // Recursive function to sort and filter children
    const filterAndSortChildren = (menus: any[]): any[] => {
      return menus
        .filter((menu) => menuMap.has(menu.menuId))
        .map((menu) => ({
          ...menu,
          children: filterAndSortChildren(menu.children).sort((a, b) =>
            a.menuName.localeCompare(b.menuName)
          ),
        }));
    };

    const sortedMenus = filterAndSortChildren(rootMenus);

    // Generate URL paths for each menu item
    const generatePaths = (menus: any[], parentPath = "") => {
      menus.forEach((menu) => {
        menu.path = `${parentPath}/${menu.menuName.replace(/\s+/g, "").toLowerCase()}`;
        if (menu.children.length > 0) {
          generatePaths(menu.children, menu.path);
        }
      });
    };

    generatePaths(sortedMenus);
    return sortedMenus;
  };

  // Fetch and build menu items
  const fetchMenu = () => {
    setMenuItems(buildMenuHierarchy(storedPermissions));
  };

  // Handle menu item click
  const handleMenuClick = (e: any, item: any) => {
    const menuId = item.menuId;
    const menuName = item.menuName;
    const path = `${item.path}?appId=${menuId}&Appname=${menuName}.aspx`;

    if (!path) {
      toast.error("Path not found");
    } else {
      sessionStorage.setItem("menuId", menuId.toString());
      sessionStorage.setItem("menuName", menuName);
      navigate(path);
    }
  };



  // Effects
  useEffect(() => {
    fetchMenu();
    // Listen for permissions update event
    const updateMenu = () => fetchMenu();
    window.addEventListener("permissionsUpdated", updateMenu);

    return () => window.removeEventListener("permissionsUpdated", updateMenu);
  }, [permissions]);

  // useEffect(() => {
  //   if (loginSuccessStatus) {
  //     // User is logged in, stay on current page
  //     // const currentPath: string = sessionStorage.getItem("currentPath")
  //     // console.log("curentPath", currentPath)
  //     // navigate(currentPath ? currentPath : "/home");
  //   } else {
  //     navigate("/login");
  //   }
  // }, [loginSuccessStatus]);

  // Fetch logged-in user data

  const getLoggedInUser = async () => {
    try {
      const response = await api.post("Auth/GetUser");
      if (response.data.isSuccess && loginSuccessStatus) {
        dispatch(loggedInUserData(response.data.data));
      }
    } catch (error: any) {
      // toast.error(error.ErrorMessage || "Failed to fetch user data");

    }
  };

  // useEffect(()=>{
  //   if (location.pathname === "/"){
  //     navigate("/home");
  //   } 
  // },[navigate])

  // useEffect(() => {
  //   if (navigateToWhenFirstLogin || navigateToWhenRefresh) {
  //     getLoggedInUser();
  //   }
  //   sessionStorage.setItem("currentPath", location.pathname)
    
  // }, [navigate]);

  // useEffect(() => {
  //   // if (loginSuccessStatus) {
  //     sessionStorage.setItem("currentPath", location.pathname)
  //   // }
  // }, [navigate])

  useEffect(() => {
    document.title = isSuperAdmin ? APP_TITLE : getBrandedAppTitle(companyName);
  }, [companyName, isSuperAdmin]);

  // Do not remove this
  useEffect(() => {
    // it is for refresing the side bar menu name
  }, [menuItems])

  



  return (
    <Box>
      <>
      <Box sx={{ display: "flex" }}>
        {/* <h1 className="text-5xl">i am box</h1> */}
        {}
        <Sidebar items={menuItems} onClick={handleMenuClick} />
        <Box
          sx={{

            flexGrow: 1,
            px: { xs: 1, sm: 2, md: 2.5 },
            py: { xs: 1, sm: 2 },
            width: isSidebarNarrow ? "100%" : `calc(100% - ${sizeConfigs.sidebar.width})`,
            minHeight: "100vh",
            maxWidth: "100%",
            backgroundColor: `var(--main-background)`,
            backgroundImage: `var(--background-image)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            overflowX: "hidden",
            overflowY: "auto",
            boxSizing: "border-box",
          }}
        >
          <Toolbar />
          <Box sx={{ mt: { xs: "64px", sm: "72px", md: "10vh" } }} />

          <Outlet />

          <Draggable>
            <Box
              sx={{
                position: "fixed",
                bottom: 20,
                right: 20,
                display: "flex",
                alignItems: "center",
              }}
            >
              {isHovered && (
                <Typography
                  variant="body2"
                  sx={{
                    marginRight: 1,
                    background: "rgba(0, 0, 0, 0.7)",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    position: "absolute",
                    bottom: "70px",
                    right: "50px",
                  }}
                >
                  Ask Me...
                </Typography>
              )}
              <Box
                component="img"
                src={ChatBotIcon}
                alt="Chatbot"
                sx={{
                  width: 60,
                  height: 60,
                  cursor: "pointer",
                  "&:hover": { opacity: 0.8 },
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setIsChatBotOpen(true)}
              />
            </Box>
          </Draggable>
        </Box>
      </Box >
      <CookieConsent />
      <ChatBot open={isChatBotOpen} onClose={() => setIsChatBotOpen(false)} />
      </>
    </Box >






  );
};

export default MainLayout;