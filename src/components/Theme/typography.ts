import { TypographyOptions } from "@mui/material/styles/createTypography";



const typography: TypographyOptions = {
  fontFamily: "WorkSans, sans-serif",
  
  h1: { fontSize: "80px", fontWeight: 900, lineHeight: 1.2, letterSpacing: "0.2px", color: "black" },
  h2: { fontSize: "28px", fontWeight: 700, lineHeight: 1.3 },
  h3: { fontSize: "24px", fontWeight: 600, lineHeight: 1.3 },
  h4: { fontSize: "20px", fontWeight: 600, lineHeight: 1.4 },
  h5: { fontSize: "18px", fontWeight: 500, lineHeight: 1.5 },
  h6: { fontSize: "16px", fontWeight: 500, lineHeight: 1.6 },

  subtitle1: { fontSize: "14px", fontWeight: 400, color: "#616161" },
  subtitle2: { fontSize: "12px", fontWeight: 400, color: "#757575" },

  body1: { fontSize: "16px", fontWeight: 400, lineHeight: 1.5 },
  body2: { fontSize: "14px", fontWeight: 400, lineHeight: 1.5 },

  button: { textTransform: "none", fontWeight: 600 },
  caption: { fontSize: "12px", fontWeight: 400, color: "#9E9E9E" },
};

export default typography;
