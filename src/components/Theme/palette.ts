import { PaletteOptions } from "@mui/material/styles";

/** VTS brand — unified with `src/components/public/publicBrand.ts` (VTS_BRAND). */
const palette: PaletteOptions = {
  primary: {
    main: "#003380",
    light: "#1e4a8a",
    dark: "#001a4d",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#0d4f8b",
    light: "#3b6fa3",
    dark: "#083358",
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
