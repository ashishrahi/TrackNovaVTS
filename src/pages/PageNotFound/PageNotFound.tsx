import { Link } from "react-router-dom";
import { Button, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";

const PageNotFound = () => {
  return (
    <Container
      className="flex flex-col items-center justify-center min-h-screen text-center"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "65vh",
        // background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)", // Soft gradient background
      }}
    >
      {/* Background animation effect */}
      <motion.div
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute inset-0 -z-10"
      />

      {/* Main Content Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: -50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", type: "spring", stiffness: 100 }}
        className="flex flex-col items-center text-center"
      >
        {/* 404 Heading with bounce effect */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: [0, -10, 0], opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut", repeat: 1 }}
        >
          <Typography variant="h1" color="error" fontWeight="bold">
            404
          </Typography>
        </motion.div>

        {/* Description Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg text-gray-700 mt-2"
        >
          Oops! The page you're looking for doesn't exist.
        </motion.p>

        {/* Animated Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            component={Link}
            to="/home"
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 4 }}
          >
            Go Home
          </Button>
        </motion.div>
      </motion.div>
    </Container>
  );
};

export default PageNotFound;
