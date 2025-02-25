import { Components } from "@mui/material/styles";

const components: Components = {

  // Button
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        padding: "10px 20px",
        fontWeight: 600,
        boxShadow: "none",
        "&:hover": {
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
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

  // Card
  MuiCard: {
    styleOverrides: {
      root: {
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        borderRadius: 12,
        padding: "16px",
      },
    },
  },

  // TextField

  MuiTextField: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: 8,
          "&.Mui-focused fieldset": {
            borderColor: "#1976D2",
          },
        },
      },
    },
  },

  // Container

  MuiContainer: {
    defaultProps: {
      maxWidth: "lg",
    },
  },

  //Typography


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
          borderRadius: 8,
          "&.Mui-focused fieldset": {
            borderColor: "#1976D2",
          },
        },
      },
      paper: {
        borderRadius: 12,
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
      },
      option: {
        padding: "10px 16px",
        "&:hover": {
          backgroundColor: "#f5f5f5",
        },
      },
    },
  },

  // MuiPaper: {
  //   styleOverrides: {
  //     root: {
  //       borderRadius: 12,
  //       padding: "16px",
  //       boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  //     },
  //   },
  // },
};

export default components;
