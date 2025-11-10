// src/App.tsx
import { Outlet, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Navigation } from "./components/Navigation";

import { ScrollToTop } from "./components/ScrollToTop";
import { ThemeTransition } from "./components/ThemeTransition";
import { Footer } from "./components/Footer";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-background relative overflow-hidden">
      {/* Theme Transition */}
      <ThemeTransition />

      {/* Background Animation */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* same motion.div animated blobs as before */}
      </div>

      {/* Layout Content */}
      <div className="relative z-10">
        <Navigation 
          currentPage={location.pathname}
          onNavigate={(path) => navigate(path)}
        />
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer onNavigate={(path) => navigate(path)} />
        <ScrollToTop />
      </div>
    </div>
  );
}
