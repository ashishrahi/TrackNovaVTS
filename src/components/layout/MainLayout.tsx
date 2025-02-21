
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Box, IconButton, Toolbar, Typography } from "@mui/material";
import sizeConfigs from "../../configs/sizeConfigs";
import Sidebar from "../common/Sidebar";
// import FolderIcon from "@mui/icons-material/Folder";
// import TouchAppIcon from "@mui/icons-material/TouchApp";
// import backgroundimage from "../../assets/images/backgroundimage.jpg";
import { useEffect, useState } from "react";
import "../common/ThemeStyle.css";
// import ChatIcon from "@mui/icons-material/Chat";
import ChatBotIcon from "../../assets/images/chatBot1.png";
import ChatBot from "../../pages/ChatBot/ChatBot";
import Draggable from "react-draggable";
import CookieConsent from "../../utils/CookieConsent";
import { useSelector } from "react-redux";

// import { toast, ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState<any>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);
  // const [loginSuccess, setLoginSuccess] = useState(0)

  const permissions = useSelector((state: any)=> state?.authSlice?.
   authUserData?.data?.data?.permissions
  );
  const loginSuccessStatus = useSelector((state: any)=> state?.authSlice?.
   authUserData?.status
  );
  // console.log("loginSuccessStatus from main layout", loginSuccessStatus)
  
  const fetchMenu = () => {

    // console.log("i am from fetchMenu")
    const storedPermissions = permissions || [];

    const buildMenuHierarchy = (permissions: any[]) => {
      const menuMap = new Map<number, any>();

      // ✅ Step 1: Store all menus in a map
      permissions?.forEach((perm: any) => {
        menuMap.set(perm.menuId, {
          menuId: perm.menuId,
          parentId: perm.parentId,
          menuName: perm.menuName,
          path: "",
          children: [],
        });
      });

      let rootMenus: any[] = [];

      // ✅ Step 2: Assign children to their parents
      menuMap.forEach((menu) => {
        if ((menu.parentId === null) && menuMap.has(menu.menuId)) {
          rootMenus.push(menu);
        } else {
          const parentMenu = menuMap.get(menu.parentId);
          if (parentMenu && menuMap.has(parentMenu.menuId)) {
            parentMenu.children.push(menu);
          }
        }
      });

      // ✅ Step 3: Define the fixed order for parent menus
      const parentMenuOrder = [
        "Vehicle Management",
        "Employee Info",
        "Email System",
        "Reports",
        "Help",

        "Admin",
      ];

      // ✅ Step 4: Filter root menus based on permissions & sort them in the given order
      rootMenus = rootMenus.filter((menu) =>
        permissions.some((perm) => perm.menuName === menu.menuName)
      );
      

      rootMenus.sort((a, b) => {
        const indexA = parentMenuOrder.indexOf(a.menuName);
        const indexB = parentMenuOrder.indexOf(b.menuName);
        return indexA - indexB;
      });

      // ✅ Step 5: Sort child items alphabetically & remove empty parents
      const filterAndSortChildren: any = (menus: any[]) => {
        return menus
          .filter((menu) => menuMap.has(menu.menuId)) // Remove non-existing menus
          .map((menu) => ({
            ...menu,
            children: filterAndSortChildren(menu.children).sort((a: any, b: any) =>
              a.menuName.localeCompare(b.menuName)
            ),
          }));
      };

      const sortedMenus = filterAndSortChildren(rootMenus);

      // ✅ Step 6: Generate Paths Recursively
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

    setMenuItems(buildMenuHierarchy(storedPermissions));
  };


  useEffect(() => {
    
    fetchMenu(); // Initial fetch

    // ✅ Listen for permission updates from login
    const updateMenu = () => fetchMenu();
    window.addEventListener("permissionsUpdated", updateMenu);

    return () => window.removeEventListener("permissionsUpdated", updateMenu);
  }, [permissions]);

   useEffect(()=>{
      if(loginSuccessStatus === 1){
          navigate("/home")
      }else{
        navigate("/")
      }
    }, [loginSuccessStatus])

  const handleMenuClick = (e: any, item: any) => {
    const menuId = item.menuId;
    const menuName = item.menuName;
    const path = `${item.path}?appId=${menuId}&Appname=${menuName}.aspx`;

    if (!path) {
      window.alert("Path Not Found");
    } else {
      sessionStorage.setItem("menuId", menuId);
      sessionStorage.setItem("menuName", menuName);
      navigate(path);
    }
  };
 
  // useEffect(() => {
  // console.log("I am from mainLayput", loginSuccess)
  // setLoginSuccess(loginSuccessStatus)
  //   if (loginSuccess && loginSuccess === 1) {
  //     toast.success("Login Successful");
  //   }

  //   return ()=>{

  //   }
  // }, [loginSuccessStatus, loginSuccess]);

  return (
    <div>
      
      {location.pathname === "/" ? (
        <Outlet />
      ) : (
        <div>
          <Box sx={{ display: "flex" }}>
            <Sidebar items={menuItems} onClick={handleMenuClick} />
            <Box
              sx={{
                flexGrow: 1,
                px: 5,
                py: 3,
                width: `calc(100% - ${sizeConfigs.sidebar.width})`,
                minHeight: "100vh",
                backgroundColor: `var(--main-background)`,
                backgroundImage: `var(--background-image)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <Toolbar />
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
                      "&:hover": {
                        opacity: 0.8,
                      },
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onClick={() => setIsChatBotOpen(true)}
                  />
                </Box>
              </Draggable>
            </Box>
          </Box>

          <CookieConsent/>
          <ChatBot open={isChatBotOpen} onClose={() => setIsChatBotOpen(false)} />
    
        </div>
      )}
    </div>
  );
};

export default MainLayout;






