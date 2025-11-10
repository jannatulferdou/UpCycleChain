import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FloatingBadgeProps {
  icon: LucideIcon;
  text: string;
  color?: string;
  delay?: number;
  position?: { x: number; y: number };
}

export function FloatingBadge({ 
  icon: Icon, 
  text, 
  color,
  delay = 0,
  position = { x: 0, y: 0 }
}: FloatingBadgeProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);

    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains('dark'));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  const badgeColor = color || (darkMode ? '#2ECC71' : '#216E5A');

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: 0
      }}
      transition={{ 
        delay,
        type: "spring",
        stiffness: 200 
      }}
    >
      <motion.div
        className="flex items-center gap-2 px-4 py-2 rounded-full shadow-lg backdrop-blur-sm border-2 whitespace-nowrap"
        style={{
          backgroundColor: `${badgeColor}20`,
          borderColor: badgeColor
        }}
        animate={{
          y: [0, -10, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay
        }}
        whileHover={{ 
          scale: 1.1,
          boxShadow: `0 10px 30px ${badgeColor}40`
        }}
      >
        <Icon size={20} style={{ color: badgeColor }} />
        <span className="text-sm" style={{ color: badgeColor }}>
          {text}
        </span>
      </motion.div>
    </motion.div>
  );
}
