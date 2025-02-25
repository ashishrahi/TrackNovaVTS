import { createTheme } from "@mui/material/styles";
import palette from "./palette";
import typography from "./typography";
import shape from "./shape";
import spacing from "./spacing";
import shadows from "./shadows";
import components from "./components";

const theme = createTheme({
  palette,
  typography,
  shape,
  spacing,
  shadows,
  components,
});

export default theme;
