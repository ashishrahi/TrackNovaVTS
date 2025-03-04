import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, Toolbar } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Draggable from "react-draggable";
import { toast } from "react-toastify";

// Components
import Sidebar from "../common/Sidebar";
import SidebarShimmerUI from "../common/SidebarShimmerUI";
import ChatBot from "../../pages/ChatBot/ChatBot";
import CookieConsent from "../../utils/CookieConsent";

// Utilities and configs
import api from "../../utils/Url";
import sizeConfigs from "../../configs/sizeConfigs";
import { loggedInUserData, removeLoggedInUser } from "../../redux/features/authSlice";

// Assets
import ChatBotIcon from "../../assets/images/chatBot1.png";
import "../common/ThemeStyle.css";

const MainLayout = () => {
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
      "Vehicle Management",
      "Employee Info",
      "Email System",
      "Reports",
      "Help",
      "Admin",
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

  // Fetch logged-in user data
  const getLoggedInUser = async () => {
    try {
      const response = await api.post("Auth/GetUser");
      if (response.data.isSuccess) {
        dispatch(loggedInUserData(response.data.data));
      }
    } catch (error: any) {
      toast.error(error.ErrorMessage || "Failed to fetch user data");
    }
  };

  // Effects
  useEffect(() => {
    fetchMenu();
    
    // Listen for permissions update event
    const updateMenu = () => fetchMenu();
    window.addEventListener("permissionsUpdated", updateMenu);
    
    return () => window.removeEventListener("permissionsUpdated", updateMenu);
  }, [storedPermissions]);

  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      // User is logged in, stay on current page
    } else {
      navigate("/");
    }
  }, [loginSuccessStatus, navigate]);

  useEffect(() => {
    getLoggedInUser();
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {location.pathname === "/" ? (
        <Outlet />
      ) : (
        <>
          <Box sx={{ display: "flex", flexGrow: 1, }}>
            {/* Sidebar */}
           <Sidebar items={menuItems} onClick={handleMenuClick} />
            
            {/* Main Content Area */}
            <Box
              component="main"
              sx={{
                flexGrow: 2,
                maxWidth:"100%",
                // width: { xs: "100%", md: `calc(100% - ${sizeConfigs.sidebar.width})` },
                minHeight: "100vh",
                backgroundColor: `var(--main-background)`,
                backgroundImage: `var(--background-image)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                padding: { xs: 2, md: 5 },
                transition: "all 0.3s ease-in-out",
                // overflowX: "hidden",
                // overflowY:'auto' 
              }}
            >
              <Toolbar />
              <Box sx={{ marginTop: "3vh" }} />
             <Outlet /> 
              
              {/* Draggable Chat Bot Icon */}
              <Draggable bounds="parent">
                <Box
                  sx={{
                    position: "fixed",
                    bottom: { xs: 10, md: 20 },
                    right: { xs: 10, md: 20 },
                    zIndex: 1000,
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
                        right: "20px",
                        whiteSpace: "nowrap",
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
                      width: { xs: 50, md: 60 },
                      height: { xs: 50, md: 60 },
                      cursor: "pointer",
                      transition: "opacity 0.2s ease",
                      "&:hover": { opacity: 0.8 },
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onClick={() => setIsChatBotOpen(true)}
                  />
                </Box>
              </Draggable>
            </Box>
          </Box>
          
          {/* Cookie Consent & Chat Bot Component */}
          <CookieConsent />
          <ChatBot open={isChatBotOpen} onClose={() => setIsChatBotOpen(false)} />
        </>
      )}
    </Box>
  );
};

export default MainLayout;