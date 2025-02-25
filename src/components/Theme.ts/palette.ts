import { PaletteOptions } from "@mui/material/styles";

const palette: PaletteOptions = {
  primary: {
    main: "#1976D2",
    light: "#63A4FF",
    dark: "#004BA0",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#FF4081",
    light: "#FF79B0",
    dark: "#C60055",
    contrastText: "#FFFFFF",
  },
  background: {
    default: "#F5F5F5",
    paper: "#FFFFFF",
  },
  text: {
    primary: "#212121",
    secondary: "#757575",
    disabled: "#BDBDBD",
  },
  action: {
    hover: "rgba(0, 0, 0, 0.08)",
    selected: "rgba(0, 0, 0, 0.14)",
    disabled: "rgba(0, 0, 0, 0.26)",
    disabledBackground: "rgba(0, 0, 0, 0.12)",
  },
};

export default palette;
