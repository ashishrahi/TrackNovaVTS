import { Components } from "@mui/material/styles";

const components: Components = {
  // Button
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: "0.75rem", // 12px
        padding: "0.625rem 1.25rem", // 10px 20px
        fontWeight: 600,
        boxShadow: "none",
        "&:hover": {
          boxShadow: "0rem 0.125rem 0.3125rem rgba(0, 0, 0, 0.2)", // 0px 2px 5px
        },
      },
      containedPrimary: {
        backgroundColor: "#1976D2",
        "&:hover": {
          backgroundColor: "#1565C0",
        },
      },
      containedSecondary: {
        backgroundColor: "#FF4081",
        "&:hover": {
          backgroundColor: "#E91E63",
        },
      },
    },
  },

  // Grid - Global Styling
  // MuiGrid: {
  //   styleOverrides: {
  //     root: {
  //       display: "flex",
  //       flexWrap: "wrap",
  //       gap: "1rem", // 16px
  //       "@media (max-width: 37.5rem)": { // 600px
  //         flexDirection: "column",
  //         gap: "0.5rem", // 8px
  //       },
  //     },
  //   },
  // },

  // Global Styles for Box (Using CSS Baseline)
  // MuiCssBaseline: {
  //   styleOverrides: {
  //     "*": {
  //       margin: 0,
  //       padding: 0,
  //       boxSizing: "border-box",
  //     },
  //     body: {
  //       fontFamily: "'Poppins', sans-serif",
  //       backgroundColor: "#f8f9fa",
  //     },
  //     // ".MuiBox-root": {
  //     //   padding: "1rem", // 16px
  //     //   borderRadius: "0.5rem", // 8px
  //     //   backgroundColor: "#fff",
  //     //   boxShadow: "0rem 0.25rem 0.5rem rgba(0, 0, 0, 0.1)", // 0px 4px 8px
  //     //   "@media (max-width: 37.5rem)": { // 600px
  //     //     padding: "0.5rem", // 8px
  //     //   },
  //     // },
  //   },
  // },

  // Card
  // MuiCard: {
  //   styleOverrides: {
  //     root: {
  //       boxShadow: "0rem 0.25rem 0.625rem rgba(0, 0, 0, 0.1)", // 0px 4px 10px
  //       borderRadius: "0.75rem", // 12px
  //       padding: "1rem", // 16px
  //     },
  //   },
  // },

  // TextField
  MuiTextField: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.5rem", // 8px
          "&.Mui-focused fieldset": {
            borderColor: "#1976D2",
          },
        },
      },
    },
  },

  // Container
  // MuiContainer: {
  //   defaultProps: {
  //     maxWidth: "lg",
  //   },
  // },

  // Typography
  MuiTypography: {
    styleOverrides: {
      root: {
        color: "#212121",
      },
    },
  },

  // Autocomplete
  MuiAutocomplete: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.5rem", // 8px
          "&.Mui-focused fieldset": {
            borderColor: "#1976D2",
          },
        },
      },
      // paper: {
      //   borderRadius: "0.75rem", // 12px
      //   boxShadow: "0rem 0.25rem 0.625rem rgba(0, 0, 0, 0.1)", // 0px 4px 10px
      // },
      // option: {
      //   padding: "0.625rem 1rem", // 10px 16px
      //   "&:hover": {
      //     backgroundColor: "#f5f5f5",
      //   },
      // },
    },
  },
};

export default components;
