import { createTheme } from "@mui/material/styles";
import palette from "./palette";
import typography from "./typography";
import shape from "./shape";
import spacing from "./spacing";
import components from "./components";

const theme = createTheme({
  palette,
  typography,
  shape,
  spacing,
  components: {
    ...components,
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0px 2px 12px rgba(15, 23, 42, 0.08)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        rounded: {
          borderRadius: "12px",
        },
        outlined: {
          borderColor: "rgba(15, 23, 42, 0.08)",
        },
      },
    },
  },
});

export default theme;
