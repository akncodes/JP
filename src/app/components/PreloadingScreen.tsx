'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function PreloadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Keep preloader visible for the full animation cycle (7.5s draw + 1s delay + a bit of buffer)
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="preloader-overlay"
        >
          {/* Radial gradient background */}
          <div className="preloader-bg" />

          {/* Animated logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="preloader-logo-wrapper"
          >
            <img
              src="/images/logo/logo-animation.svg"
              alt="JG University"
              className="preloader-logo"
            />
          </motion.div>

          {/* University name beneath */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="preloader-name"
          >
            JG University
          </motion.p>

          {/* Animated progress bar */}
          <motion.div className="preloader-progress-track">
            <motion.div
              className="preloader-progress-fill"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3.5, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
