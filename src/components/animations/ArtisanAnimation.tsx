import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ArtisanAnimationProps {
  size?: number;
  className?: string;
}

export function ArtisanAnimation({ size = 200, className = '' }: ArtisanAnimationProps) {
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

  const primaryColor = darkMode ? '#2ECC71' : '#216E5A';
  const secondaryColor = darkMode ? '#B8956A' : '#7A5C3E';
  const accentColor = darkMode ? '#FFB84D' : '#F29F05';

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Artisan figure */}
        <g>
          {/* Head */}
          <motion.circle
            cx="100"
            cy="50"
            r="20"
            fill={primaryColor}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          />
          
          {/* Body */}
          <motion.rect
            x="85"
            y="70"
            width="30"
            height="40"
            rx="5"
            fill={secondaryColor}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />

          {/* Left arm - animated sewing motion */}
          <motion.line
            x1="85"
            y1="80"
            x2="60"
            y2="95"
            stroke={secondaryColor}
            strokeWidth="6"
            strokeLinecap="round"
            animate={{
              x2: [60, 55, 60],
              y2: [95, 100, 95]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Right arm - animated sewing motion */}
          <motion.line
            x1="115"
            y1="80"
            x2="140"
            y2="95"
            stroke={secondaryColor}
            strokeWidth="6"
            strokeLinecap="round"
            animate={{
              x2: [140, 145, 140],
              y2: [95, 100, 95]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.75
            }}
          />

          {/* Legs */}
          <motion.line
            x1="92"
            y1="110"
            x2="85"
            y2="140"
            stroke={primaryColor}
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          />
          <motion.line
            x1="108"
            y1="110"
            x2="115"
            y2="140"
            stroke={primaryColor}
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          />
        </g>

        {/* Fabric piece being worked on */}
        <motion.rect
          x="70"
          y="95"
          width="60"
          height="30"
          rx="3"
          fill={accentColor}
          fillOpacity="0.3"
          stroke={accentColor}
          strokeWidth="2"
          animate={{
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Thread/needle animation */}
        <motion.g>
          {/* Needle */}
          <motion.line
            x1="100"
            y1="90"
            x2="100"
            y2="100"
            stroke={primaryColor}
            strokeWidth="2"
            strokeLinecap="round"
            animate={{
              y1: [90, 105, 90],
              y2: [100, 115, 100]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Thread */}
          <motion.path
            d="M 100 100 Q 110 105 120 110"
            stroke={accentColor}
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="4 2"
            animate={{
              pathLength: [0, 1, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.g>

        {/* Sparkles indicating craftsmanship */}
        {[0, 1, 2].map((i) => (
          <motion.g key={i}>
            <motion.path
              d="M 0 -8 L 0 8 M -8 0 L 8 0"
              stroke={accentColor}
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ 
                opacity: 0,
                scale: 0,
                x: 130 + i * 20,
                y: 60 + i * 15
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                rotate: [0, 180]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut"
              }}
            />
          </motion.g>
        ))}

        {/* Money/coin animation - showing income */}
        <motion.g>
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={i}
              cx="160"
              cy="150"
              r="8"
              fill={accentColor}
              stroke={secondaryColor}
              strokeWidth="2"
              initial={{ y: 0, opacity: 0 }}
              animate={{
                y: -100,
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.7,
                ease: "easeOut"
              }}
            />
          ))}
        </motion.g>

        {/* Bangladesh flag colors in corner */}
        <motion.circle
          cx="30"
          cy="170"
          r="12"
          fill="#006A4E"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        />
        <motion.circle
          cx="30"
          cy="170"
          r="6"
          fill="#F42A41"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
        />
      </svg>
    </div>
  );
}
