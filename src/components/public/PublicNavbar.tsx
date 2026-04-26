import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { VTS_BRAND, VTS_BRAND_HOVER } from "./publicBrand";
import { BRAND } from "../../config/brand";
import trackNovaLogo from "../../assets/images/tracknova.jpg";

const navItems: { label: string; to: string }[] = [
  { label: "Features", to: "/features" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Demo", to: "/demo" },
];

const PublicNavbar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [logoLoadFailed, setLogoLoadFailed] = useState(false);
  const open = Boolean(anchorEl);
  const isMdUp = useMediaQuery((t: Theme) => t.breakpoints.up("md"));
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const accessToken = useSelector((s: RootState) => s?.authSlice?.saasLoginToken?.accessToken);

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const go = (to: string) => {
    navigate(to);
    handleCloseMenu();
  };

  const navButtonSx = (to: string) => {
    const active = pathname === to;
    return {
      textTransform: "none" as const,
      fontWeight: 600,
      color: "text.primary",
      borderRadius: 2,
      px: 1.25,
      position: "relative" as const,
      bgcolor: active ? "action.selected" : "transparent",
      transition: "background-color 0.2s ease, color 0.2s ease",
      "&:hover": {
        bgcolor: active ? "action.selected" : "action.hover",
      },
    };
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.primary",
        backdropFilter: "saturate(120%) blur(8px)",
        backgroundColor: (t) => (t.palette.mode === "light" ? "rgba(255, 255, 255, 0.9)" : t.palette.background.paper),
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, sm: 72 }, gap: 2 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mr: { xs: "auto", md: 0 },
              transition: "opacity 0.2s ease",
              "&:hover": { opacity: 0.88 },
            }}
          >
            {!logoLoadFailed ? (
              <Box
                component="img"
                src={trackNovaLogo}
                alt="TrackNova Logo"
                onError={() => setLogoLoadFailed(true)}
                sx={{ height: { xs: 28, sm: 32 }, width: "auto", objectFit: "contain" }}
              />
            ) : null}
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.02em", color: VTS_BRAND }}>
              {BRAND.name}
            </Typography>
          </Box>

          {isMdUp && (
            <Box sx={{ display: "flex", gap: 0.25, flexGrow: 1, justifyContent: "center" }}>
              {navItems.map((item) => (
                <Button key={item.to} component={RouterLink} to={item.to} color="inherit" sx={navButtonSx(item.to)}>
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
            {!isMdUp && (
              <>
                <IconButton onClick={handleOpenMenu} edge="end" aria-label="Open menu" size="large">
                  <MenuIcon />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleCloseMenu}
                  keepMounted
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                  slotProps={{ paper: { elevation: 8, sx: { minWidth: 220, borderRadius: 2, mt: 1 } } }}
                >
                  {navItems.map((item) => {
                    const active = pathname === item.to;
                    return (
                      <MenuItem
                        key={item.to}
                        onClick={() => go(item.to)}
                        selected={active}
                        sx={{ py: 1.25, borderRadius: 1, mx: 0.5 }}
                      >
                        {item.label}
                      </MenuItem>
                    );
                  })}
                  <Divider sx={{ my: 0.5 }} />
                  <MenuItem onClick={() => go("/signup")} sx={{ py: 1.25, borderRadius: 1, mx: 0.5 }}>
                    Create Company Workspace
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      if (accessToken) navigate("/home");
                      else go("/login");
                    }}
                    sx={{ py: 1.25, borderRadius: 1, mx: 0.5, fontWeight: 600, color: VTS_BRAND }}
                  >
                    {accessToken ? "Go to app" : "Log in"}
                  </MenuItem>
                </Menu>
              </>
            )}

            {isMdUp && (
              <>
                {accessToken ? (
                  <Button
                    variant="outlined"
                    onClick={() => navigate("/home")}
                    sx={{ textTransform: "none", fontWeight: 600, borderColor: "divider" }}
                  >
                    Go to app
                  </Button>
                ) : null}
                <Button
                  component={RouterLink}
                  to={accessToken ? "/company" : "/signup"}
                  color="inherit"
                  sx={{ textTransform: "none", fontWeight: 600, display: { xs: "none", sm: "inline-flex" } }}
                >
                  {accessToken ? "Company" : "Sign up"}
                </Button>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="contained"
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    bgcolor: VTS_BRAND,
                    boxShadow: "none",
                    "&:hover": { bgcolor: VTS_BRAND_HOVER, boxShadow: "0 2px 8px rgba(0, 26, 77, 0.15)" },
                  }}
                >
                  {accessToken ? "Account" : "Log in"}
                </Button>
                <Button
                  variant="outlined"
                  component={RouterLink}
                  to="/demo"
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderColor: VTS_BRAND,
                    color: VTS_BRAND,
                    "&:hover": { borderColor: VTS_BRAND_HOVER, color: VTS_BRAND_HOVER, bgcolor: "action.hover" },
                  }}
                >
                  Book demo
                </Button>
              </>
            )}

            {!isMdUp && !accessToken && (
              <Button
                size="small"
                component={RouterLink}
                to="/login"
                variant="contained"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  bgcolor: VTS_BRAND,
                  "&:hover": { bgcolor: VTS_BRAND_HOVER },
                  display: { xs: "inline-flex", md: "none" },
                }}
              >
                Log in
              </Button>
            )}
            {!isMdUp && accessToken && (
              <Button
                size="small"
                variant="outlined"
                onClick={() => navigate("/home")}
                sx={{ textTransform: "none", fontWeight: 600 }}
              >
                App
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default PublicNavbar;
