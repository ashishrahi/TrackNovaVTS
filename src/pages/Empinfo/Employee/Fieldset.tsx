import React, { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { SxProps, Theme } from "@mui/system";


interface FieldsetProps {
  title?: ReactNode;
  color?: string;
  sm?: SxProps<Theme>;
  titleSize?: string;
  borderWidth?: number;
  borderRadius?: number;
  children: ReactNode;
  sx?: SxProps<Theme>;
  padding?: number | string; // Add padding prop


}

const Fieldset = ({
  title,
  color = "#000000",
  titleSize = "1rem",
  borderWidth = 1,
  borderRadius = 2,
  children,
  sm = {},
  sx = {},
  padding = 2, // Default padding value
  ...props
}: FieldsetProps) => {
  return (
    <Box
      component="fieldset"
      sx={{
        borderColor: color,
        borderWidth: borderWidth,
        borderRadius: borderRadius,
        padding: padding, // Apply padding here
        ...sx,
      }}
      {...props}
    >
      {title && (
        <Typography
          component="legend"
          sx={{
            color: color,
            fontSize: titleSize,
          }}
        >
          {title}
        </Typography>
      )}
      {children}
    </Box>
  );
};

export default Fieldset;
