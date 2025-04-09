import React from "react";
import {
  Drawer, IconButton, Divider, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Stack, Box, Paper, TextField, InputAdornment,
  Skeleton, Autocomplete
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

interface DrawerMenuProps {
  open: boolean;
  onClose: () => void;
  openlogo: boolean;
  isLoading: boolean;
  loged: string;
  allMenuNames: string[];
  homeColor: string;
  handleDrawerClose: () => void;
  handleAutocompleteChange: (event: any, value: string | null) => void;
  handleSearchInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  routeChangeHome: () => void;
  setHomeColor: (color: string) => void;
  renderMenu: (items: any[]) => React.ReactNode;
  filteredItems: any[];
  drawerStyles: string;
}

const DrawerMenu: React.FC<DrawerMenuProps> = ({
  open,
  onClose,
  openlogo,
  isLoading,
  loged,
  allMenuNames,
  homeColor,
  handleDrawerClose,
  handleAutocompleteChange,
  handleSearchInputChange,
  routeChangeHome,
  setHomeColor,
  renderMenu,
  filteredItems,
  drawerStyles,



}) => {

console.log('filteredItemsList:',filteredItems)
console.log("window.innerWidth:",window.innerWidth)
console.log("renderMenu output:", renderMenu(filteredItems));



  return (
    <Drawer
      anchor="left"
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{
        sx: {
          width: 260,
          backgroundColor: drawerStyles,
          color: `var(--drawer-color)`,
          overflowY: "auto",
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          display: { xs: "block", sm: "none" }, // show only on mobile
        },
      }}
    >
      <Stack sx={{ width: "100%", height: "16vh", mb: '2vh' }} direction="row" justifyContent="center">
        
          {/* <Box sx={{ mt: "1rem" }}>
            
              <img src={loged} width={100} height={100} />
            
              <Skeleton variant="circular" width={100} height={100} />
          
          </Box> */}
        
      </Stack>

      {/* <IconButton onClick={handleDrawerClose}>
        <ChevronLeftIcon />
      </IconButton> */}

      <Divider />

      
        <Paper component="form" sx={{ m: "0.5rem", display: "flex", alignItems: "center", mt: "2vh" }}>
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
      

      <Divider />

      <List sx={{ padding: 0 }}>
        <ListItem disablePadding>
          <ListItemButton
            sx={{ px: 4.5 }}
            onClick={() => {
              routeChangeHome();
              setHomeColor("#FF0000");
            }}
          >
            <ListItemIcon sx={{ color: homeColor }}>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>
      </List>

  {renderMenu(filteredItems)}
    </Drawer>
  );
};

export default DrawerMenu;
