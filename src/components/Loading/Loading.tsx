import React from 'react';
import { motion } from 'framer-motion';
import { useAppBranding } from '../../hooks/useAppBranding';
import { BrandLogoOrInitial } from '../common/BrandLogoOrInitial';
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const Loading = () => {
  const branding = useAppBranding();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000, // Ensure it's on top of the content
        backdropFilter: 'blur(5px)', // Optional: adds blur effect to the background
        backgroundColor: 'rgba(255, 255, 255, 0.7)', // Optional: semi-transparent background
        borderRadius: '10px', // Optional: adds rounded corners
        padding: '20px', // Optional: padding around content
      }}
    >
      <motion.div variants={itemVariants} style={{ marginBottom: 30 }}>
        <BrandLogoOrInitial
          logoSrc={branding.logoSrc}
          companyName={branding.companyName}
          isSuperAdmin={branding.isSuperAdmin}
          accentColor={branding.primaryColor}
          width={100}
          height={100}
        />
      </motion.div>
      <motion.div variants={itemVariants} style={{ marginBottom: 16, fontWeight: 700 }}>
        {branding.companyName}
      </motion.div>

      <motion.div
        variants={itemVariants}
        style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#1976d2',
              display: 'inline-block',
            }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              repeatType: 'loop',
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Loading;
