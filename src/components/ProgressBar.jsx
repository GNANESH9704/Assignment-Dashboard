import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ progress, size = 'default' }) => {
  const getProgressColor = (progress) => {
    if (progress === 100) return 'from-green-500 to-green-600';
    if (progress >= 75) return 'from-green-400 to-green-500';
    if (progress >= 50) return 'from-yellow-400 to-yellow-500';
    if (progress >= 25) return 'from-orange-400 to-orange-500';
    return 'from-red-400 to-red-500';
  };

  const getHeight = () => {
    switch (size) {
      case 'sm': return 'h-1.5';
      case 'lg': return 'h-3';
      default: return 'h-2';
    }
  };

  return (
    <div className={`w-full bg-gray-200 rounded-full ${getHeight()} overflow-hidden`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ 
          type: "spring", 
          stiffness: 50, 
          damping: 15,
          duration: 0.8 
        }}
        className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(progress)} shadow-inner`}
      >
        {/* Animated shimmer effect */}
        {progress > 0 && progress < 100 && (
          <motion.div
            animate={{ x: ['0%', '100%'] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1/2 h-full bg-white/30 skew-x-12"
          />
        )}
      </motion.div>
    </div>
  );
};

export default ProgressBar;