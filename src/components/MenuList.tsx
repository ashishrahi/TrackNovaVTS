import React from "react";
import { Box, List, ListItem, ListItemIcon, ListItemText, Tooltip, Divider } from "@mui/material";
import { FaRegFolderOpen } from "react-icons/fa";
import FolderIcon from "@mui/icons-material/Folder";
import DescriptionIcon from "@mui/icons-material/Description";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface MenuItem {
  menuId: string;
  menuName: string;
  children?: MenuItem[];
}

interface MenuListProps {
  menus: MenuItem[];
  level?: number;
  openlogo: boolean;
  openMenus: Set<string>;
  activeMenu: string;
  handleMenuClick: (menu: MenuItem) => void;
  toggleMenu: (menuId: string) => void;
}

const MenuList: React.FC<MenuListProps> = ({
  menus,
  level = 0,
  openlogo,
  openMenus,
  activeMenu,
  handleMenuClick,
  toggleMenu,
}) => {
  if (!openlogo) return null;

  return (
    <Box
      sx={{
        position: "relative",
        overflowY: "auto",
        maxHeight: "calc(100vh - 64px)",
        "&::-webkit-scrollbar": { width: "2px" },
        "&::-webkit-scrollbar-thumb": { backgroundColor: "white", borderRadius: "6px" },
        "&::-webkit-scrollbar-thumb:hover": { backgroundColor: "white" },
        "&::-webkit-scrollbar-track": { backgroundColor: "#f1f1f1" },
        scrollbarWidth: "bold",
        scrollbarColor: "#888",
      }}
    >
      {menus.map((menu, index) => (
        <React.Fragment key={menu.menuId}>
          <List sx={{ paddingY: 0, margin: 0 }}>
            <ListItem
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingLeft: `${level * 8}px`,
                paddingY: 1,
                cursor: "pointer",
                "&:hover": { backgroundColor: "#f8f9fa" },
                borderRadius: "6px",
                minHeight: 36,
                transition: "background 0.3s ease-in-out",
              }}
              onClick={() => handleMenuClick(menu)}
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
                    toggleMenu(menu.menuId);
                  }}
                >
                  {menu.children?.length ? (
                    openMenus.has(menu.menuId) ? (
                      <FaRegFolderOpen style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: "18px" }} />
                    ) : (
                      <FolderIcon style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: "18px" }} />
                    )
                  ) : (
                    <DescriptionIcon style={{ color: activeMenu === menu.menuId ? "#FF0000" : "#42AEEE", fontSize: "18px" }} />
                  )}
                </ListItemIcon>

                <Tooltip title={menu.menuName} arrow>
                  <ListItemText
                    primary={menu.menuName}
                    sx={{
                      fontWeight: level === 0 ? "bold" : "normal",
                      fontSize: `${level === 0 ? 13 : 11}px`,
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
                    paddingRight: "16px",
                    minWidth: "32px",
                    justifyContent: "flex-end",
                    cursor: "pointer",
                    color: "#42AEEE",
                    transition: "transform 0.3s ease-in-out",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMenu(menu.menuId);
                  }}
                >
                  {openMenus.has(menu.menuId) ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                </ListItemIcon>
              ) : null}
            </ListItem>
          </List>

          {openMenus.has(menu.menuId) && menu.children?.length ? (
            <List sx={{ backgroundColor: "inherit", paddingY: 0, margin: 0 }}>
              <MenuList
                menus={menu.children}
                level={level + 1}
                openlogo={openlogo}
                openMenus={openMenus}
                activeMenu={activeMenu}
                handleMenuClick={handleMenuClick}
                toggleMenu={toggleMenu}
              />
            </List>
          ) : null}

          {index < menus.length - 1 && level === 0 && <Divider sx={{ marginY: 1, backgroundColor: "#ccc" }} />}
        </React.Fragment>
      ))}
    </Box>
  );
};

export default MenuList;
