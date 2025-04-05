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

const AnimatedLoadingScreen = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f0f2f5'
      }}
    >
      <motion.img
        src={Logo1}
        alt="Vehicle Tracking"
        style={{ width: 100, marginBottom: 20 }}
        variants={itemVariants}
      />
      <motion.div variants={itemVariants}>
        <Typography variant="h5" gutterBottom>
          Tracking in progress...
        </Typography>
      </motion.div>
      <motion.div variants={itemVariants}>
        <CircularProgress color="primary" size={50} />
      </motion.div>
    </motion.div>
  );
};

export default AnimatedLoadingScreen;
