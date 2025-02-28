import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

// Shimmer Animation Styles (Defined Directly in styled Component)
const ShimmerBox = styled(Box)(({ theme }) => ({
  background: "linear-gradient(90deg,rgb(235, 229, 229) 25%,rgb(223, 218, 218) 50%,rgb(127, 209, 235) 75%)",
//   background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite",
  borderRadius: "50%", // Ensure circular shape
  "@keyframes shimmer": {
    "0%": { backgroundPosition: "200% 0" },
    "100%": { backgroundPosition: "-200% 0" },
  },
}));

const RotatingLoader = styled(Box)(() => ({
  border: "8px solid #f0f0f0", // Base border color
  borderTop: "8px solid #e0e0e0", // Animated top border
  borderRadius: "50%", // Circular shape
  animation: "rotate 1s linear infinite", // Reduced to 1s for smoother rotation
  "@keyframes rotate": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
}));

// ShimmerPieChart Component
const PieChartShimmer = () => {
  return (
    <Box
      sx={{
        width: 220, // Match your PieChart height as width for a circle
        height: 220, // Match your PieChart height
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // backgroundColor: "red"
      }}
    >
      {/* Outer Circle with Shimmer Effect */}
      <ShimmerBox
        sx={{
          width: "100%",
          height: "100%",
          justifyContent: "center",
        alignItems: "center",
        //   position: "absolute",
        }}
      />

      {/* Inner Rotating Loader */}
      <RotatingLoader
        sx={{
          width: 60, // Inner loader size
          height: 60,
          position: "absolute",
        }}
      />
    </Box>
  );
};

export default PieChartShimmer;