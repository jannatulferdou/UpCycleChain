import React from "react";
import { Outlet } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { JhutFloatingAnimation } from "../../../components/animations/JhutFloatingAnimation";
import { ScrollToTop } from "../../../components/ScrollToTop";
import { ThemeTransition } from "../../../components/ThemeTransition";

const AuthLayouts: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-background relative overflow-hidden">
      {/* Theme Transition */}
      <ThemeTransition />

      {/* Background Animated Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <JhutFloatingAnimation />

        {/* Animated gradient blobs like main layout */}
        <motion.div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 20% 20%, #216E5A 0%, transparent 50%)",
              "radial-gradient(circle at 80% 80%, #F29F05 0%, transparent 50%)",
              "radial-gradient(circle at 40% 60%, #7A5C3E 0%, transparent 50%)",
              "radial-gradient(circle at 20% 20%, #216E5A 0%, transparent 50%)",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Layout Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-12">
        <main className="w-full max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <ScrollToTop />
      </div>
    </div>
  );
};

export default AuthLayouts;
