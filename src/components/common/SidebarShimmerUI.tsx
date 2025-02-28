import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";

// Shimmer Animation Styles
const shimmerStyles = {
  shimmer: {
    background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.5s infinite",
  },
  "@keyframes shimmer": {
    "0%": { backgroundPosition: "200% 0" },
    "100%": { backgroundPosition: "-200% 0" },
  },
};

// Styled Shimmer Box
const ShimmerBox = styled(Box)(({ theme }) => ({
  ...shimmerStyles.shimmer,
  borderRadius: theme.shape.borderRadius,
}));

// ShimmerMenu Component
const SidebarShimmerUI = ({ level = 0 }: { level?: number }) => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "30vw",
        overflowY: "auto", // Fixed from 'overflow'
        maxHeight: "100vh",
        "&::-webkit-scrollbar": {
          width: "2px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "white",
          borderRadius: "6px",
        },
        "&::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "white",
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "#f1f1f1",
        },
        scrollbarWidth: "thin", // Fixed from 'bold'
        scrollbarColor: "#888 #f1f1f1",
      }}
    >
      {Array.from({ length: 10 }).map((_, index) => (
        <React.Fragment key={index}>
          {/* Parent Menu List */}
          <List sx={{ paddingY: 0, margin: 0 }}>
            <ListItem
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingLeft: `${level * 8}px`,
                paddingY: 1,
                minHeight: 36,
              }}
            >
              {/* Left Section: Icon + Menu Name */}
              <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1, marginLeft: "2vh" }}>
                <ShimmerBox sx={{ width: 24, height: 24, minWidth: 32 }} />
                <ShimmerBox sx={{ width: "60%", height: 16, ml: 2 }} />
              </Box>

              {/* Right Section: Caret for Expand/Collapse (randomly shown) */}
              {index % 2 === 0 && (
                <ShimmerBox sx={{ width: 24, height: 24, minWidth: 32, mr: 2 }} />
              )}
            </ListItem>
          </List>

          {/* Divider only for parent menu items */}
          {index < 4 && level === 0 && (
            <Divider sx={{ marginY: 1, backgroundColor: "#ccc" }} />
          )}
        </React.Fragment>
      ))}
    </Box>
  );
};

export default SidebarShimmerUI;