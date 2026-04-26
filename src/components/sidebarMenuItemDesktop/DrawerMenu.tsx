import React from "react";
import {
  Drawer, IconButton, Divider, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Stack, Box, Paper, TextField, InputAdornment,
  Autocomplete, Toolbar, Typography
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import CloseIcon from "@mui/icons-material/Close";
import { BrandLogoOrInitial } from "../common/BrandLogoOrInitial";

interface DrawerMenuProps {
  /** When false, the temporary drawer is not shown (desktop uses permanent sidebar). */
  isNarrow: boolean;
  open: boolean;
  onClose: () => void;
  openlogo: boolean;
  isLoading: boolean;
  logoSrc: string | null;
  companyName: string;
  isSuperAdmin: boolean;
  accentColor: string | null;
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
  isNarrow,
  open,
  onClose,
  openlogo,
  isLoading,
  logoSrc,
  companyName,
  isSuperAdmin,
  accentColor,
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




  return (
    <Drawer
      anchor="left"
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{
        sx: {
          width: "min(100vw - 1rem, 20rem)",
          maxWidth: "100vw",
          pt: "env(safe-area-inset-top)",
          pb: "env(safe-area-inset-bottom)",
          backgroundColor: drawerStyles,
          color: `var(--drawer-color)`,
          overflowY: "auto",
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          display: isNarrow ? "block" : "none",
        },
      }}
    >
      <Toolbar
        sx={{ minHeight: 48, pl: 1, pr: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}
        disableGutters
        variant="dense"
      >
        <Typography variant="subtitle1" fontWeight={600} sx={{ pl: 1, flex: 1 }}>
          Menu
        </Typography>
        <IconButton
          onClick={onClose}
          aria-label="Close menu"
          size="large"
          sx={{ p: 1.25 }}
        >
          <CloseIcon />
        </IconButton>
      </Toolbar>

      {openlogo && (
        <Stack sx={{ width: "100%", minHeight: 64, mb: 1, px: 1 }} direction="row" justifyContent="center" alignItems="center">
          {!isLoading ? (
            <BrandLogoOrInitial
              logoSrc={logoSrc}
              companyName={companyName}
              isSuperAdmin={isSuperAdmin}
              accentColor={accentColor}
              width={120}
              height={72}
            />
          ) : null}
        </Stack>
      )}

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
            sx={{ px: 2, minHeight: 48 }}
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
