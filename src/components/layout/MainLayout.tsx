/* eslint-disable */


import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Box, IconButton, Toolbar, Typography } from "@mui/material";
import sizeConfigs from "../../configs/sizeConfigs";
import Sidebar from "../common/Sidebar";
import { useEffect, useState } from "react";
import "../common/ThemeStyle.css";
import ChatBotIcon from "../../assets/images/chatBot1.png";
import ChatBot from "../../pages/ChatBot/ChatBot";
import Draggable from "react-draggable";
import CookieConsent from "../../utils/CookieConsent";
import {  useDispatch, useSelector } from "react-redux";
import SidebarShimmerUI from "../common/SidebarShimmerUI";
import api from "../../utils/Url";
import { loggedInUserData, removeLoggedInUser } from "../../redux/features/authSlice";
import { toast } from "react-toastify";
// import { addAuthData } from "../../redux/features/authSlice";
// import api from "../../utils/Url";

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menuItems, setMenuItems] = useState<any>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);
  // const [ eventTrigger, setEventTrigger ] = useState(0);

  // const dispatch = useDispatch();
  
  let permissions = useSelector((state: any) => 
    state?.authSlice?.authUserData?.data?.permissions
  );

  const loginSuccessStatus = useSelector((state: any) => 
    state?.authSlice?.authUserData?.isSuccess
  );

  const storedPermissions = permissions && permissions?.filter((prem:any) => (prem.isView === true));


  const fetchMenu = () => {

    // buildMenuHierarchy

    const buildMenuHierarchy = (permissions: any[]) => {

      const menuMap = new Map<number, any>();
      // ✅ Step 1: Store all menus in a map
        permissions?.forEach((perm: any) => {
        menuMap.set(perm.menuId, { // key=2 => values={}
          menuId: perm.menuId,
          parentId: perm.parentId,
          menuName: perm.menuName,
          path: "",
          children: [],
        });
      });
      let rootMenus: any[] = [];

      // ✅ Step 2: Correctly assign children to parents
      menuMap.forEach((menu) => {
        // If parentId is null or undefined, it's a root menu
          
        if (menu.parentId === null || menu.parentId === undefined) {

          rootMenus.push(menu);
        } else {
          // Find parent and add this menu as a child
          const parentMenu = menuMap.get(menu.parentId);
          if (parentMenu) {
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

      // ✅ Step 4: Filter and sort root menus
      rootMenus = rootMenus.filter((menu) =>
        permissions.some((perm) => perm.menuName === menu.menuName)
      );

      

      rootMenus.sort((a, b) => {
        const indexA = parentMenuOrder.indexOf(a.menuName);
        const indexB = parentMenuOrder.indexOf(b.menuName);
        return indexA - indexB;
      });


      
// ✅ Step 5: Sort children alphabetically and filter invalid menus

      const filterAndSortChildren: any = (menus: any[]) => {
        return menus
          .filter((menu) => menuMap.has(menu.menuId)) // Ensure menu exists
          .map((menu: any) => ({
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
    // console.log("useEffect running with permissions:", permissions);
    fetchMenu();
   

    const updateMenu = () => {
      // console.log("permissionsUpdated event triggered");
      // setEventTrigger(prev => ( prev +1 ))
      fetchMenu();
    };
    window.addEventListener("permissionsUpdated", updateMenu);

    return () => window.removeEventListener("permissionsUpdated", updateMenu);
  }, [  storedPermissions]);

  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      // navigate("/home");
    } else {
      navigate("/");
    }
  }, [loginSuccessStatus, loginSuccessStatus, permissions]);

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

  // useEffect(()=>{
  //   async function reloadVerifyUser(){
  //     try {
  //       const response:any = await api.get("Auth/Refresh")
  //       console.log("response when user reload the page", response)
  //       if (response?.data?.data?.token) {
  //         dispatch(addAuthData(response.data.data)); // Store full user data
  //       }
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   } 
  //   reloadVerifyUser();
  // }, [dispatch])
  // 
   
  // fetching loggedIn User Data;
  
  async function getLoggedInUser(){
    try {
      const user:any = await api.post("Auth/GetUser");
      if(user.data.isSuccess){
        dispatch(loggedInUserData(user?.data?.data));
      }
    } catch (error:any) {
      toast.error(error.ErrorMessage);
    }
  } 

  useEffect(()=>{
    getLoggedInUser()

    // return ()=>{
    //   dispatch(removeLoggedInUser());
    // }
  }, [])

  return (
    <Box>
      {location.pathname === "/" ? (
        <Outlet />
      ) : (
        <Box>
          <Box sx={{ display: "flex" }}>  
           { menuItems.length > 0 ? <Sidebar items={menuItems} onClick={handleMenuClick} /> : <SidebarShimmerUI /> }
           
           {/* <SidebarShimmerUI /> */}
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
              <div  style={{marginTop: "7vh"}}/>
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
          </Box>
          <CookieConsent />
          <ChatBot open={isChatBotOpen} onClose={() => setIsChatBotOpen(false)} />
        </Box>
      )}
    </Box>
  );
};

export default MainLayout;