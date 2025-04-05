import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import Logo1 from '../../assets/images/log1.png'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};
type LoadingProps = {
  text: string;
};
const Loading = ({ text }: LoadingProps) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
      
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        justifyItems: "center",
        alignItems: "center",
        // minHeight: '100vh',
        background: "transparent",
        backdropFilter: "blur (2px)",
        // backgroundColor: "black",
        // opacity: "1"
        // backgroundColor: "transparent"
      }}
    >
      <motion.img
        style={{
          display: "flex",
        justifyContent: "center",
        justifyItems: "center",
        alignItems: "center",
        width: 100, marginBottom: 20
        }}
        src={Logo1}
        alt="Vehicle Tracking"
      
        variants={itemVariants}
      />
      <motion.div variants={itemVariants}>
        <Typography variant="h5" gutterBottom>
          {text}
        </Typography>
      </motion.div>
      <motion.div variants={itemVariants}>
        <CircularProgress color="primary" size={50} />
      </motion.div>
    </motion.div>
  );
};

export default Loading;
