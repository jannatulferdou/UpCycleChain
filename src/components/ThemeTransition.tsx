import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function ThemeTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleThemeChange = () => {
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    };

    // Listen for theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          handleThemeChange();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-[9999] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#216E5A]/10 via-transparent to-[#F29F05]/10 dark:from-[#2ECC71]/10 dark:to-[#FFB84D]/10" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
