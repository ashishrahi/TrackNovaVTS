import { Link } from "react-router-dom";
import { Button, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";

const PageNotFound = () => {
  return (
    <Container className="flex flex-col items-center justify-center min-h-screen text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <Typography variant="h1" color="error" fontWeight="bold">
          404
        </Typography>
        <Typography variant="h5" color="textSecondary" mt={2}>
          Oops! The page you're looking for doesn't exist.
        </Typography>
        <Button
          component={Link}
          to="/Home"
          variant="contained"
          color="primary"
          size="large"
          sx={{ mt: 4 }}
        >
          Go Home
        </Button>
      </motion.div>
    </Container>
  );
};

export default PageNotFound;
