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
        transition: "background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, color 0.2s ease, transform 0.2s ease",
        "&:hover": {
          boxShadow: "0 2px 8px rgba(0, 26, 77, 0.12)",
        },
      },
      containedPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        "&:hover": {
          backgroundColor: theme.palette.primary.dark,
        },
      }),
      containedSecondary: ({ theme }) => ({
        backgroundColor: theme.palette.secondary.main,
        "&:hover": {
          backgroundColor: theme.palette.secondary.dark,
        },
      }),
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
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: "0.5rem",
        transition: "box-shadow 0.2s ease, border-color 0.2s ease",
        "&.Mui-focused": {
          boxShadow: `0 0 0 3px ${theme.palette.mode === "light" ? "rgba(0, 51, 128, 0.1)" : "rgba(0, 51, 128, 0.22)"}`,
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.primary.main,
        },
      }),
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.5rem", // 8px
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
      root: ({ theme }) => ({
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.5rem", // 8px
          "&.Mui-focused fieldset": {
            borderColor: theme.palette.primary.main,
          },
        },
      }),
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
