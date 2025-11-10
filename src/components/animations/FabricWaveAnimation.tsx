import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface FabricWaveAnimationProps {
  colors?: string[];
  height?: number;
  className?: string;
}

export function FabricWaveAnimation({ 
  colors = ['#216E5A', '#7A5C3E', '#F29F05'],
  height = 200,
  className = ''
}: FabricWaveAnimationProps) {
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

  const darkColors = ['#2ECC71', '#B8956A', '#FFB84D'];
  const activeColors = darkMode ? darkColors : colors;

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ height }}>
      {/* Fabric strips that wave */}
      {[0, 1, 2, 3, 4].map((stripIndex) => (
        <motion.div
          key={stripIndex}
          className="absolute inset-x-0"
          style={{
            height: height / 5,
            top: (height / 5) * stripIndex,
            background: `linear-gradient(90deg, ${activeColors[stripIndex % 3]}40, ${activeColors[(stripIndex + 1) % 3]}40)`,
            transformOrigin: 'center center'
          }}
          animate={{
            scaleY: [1, 1.1, 0.9, 1],
            x: [0, 10, -10, 0]
          }}
          transition={{
            duration: 3 + stripIndex * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: stripIndex * 0.2
          }}
        >
          {/* Texture pattern */}
          <svg className="w-full h-full opacity-30">
            <pattern 
              id={`fabric-pattern-${stripIndex}`} 
              x="0" 
              y="0" 
              width="20" 
              height="20" 
              patternUnits="userSpaceOnUse"
            >
              <motion.line 
                x1="0" 
                y1="0" 
                x2="0" 
                y2="20" 
                stroke={activeColors[stripIndex % 3]} 
                strokeWidth="1"
                animate={{
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: stripIndex * 0.1
                }}
              />
              <motion.line 
                x1="0" 
                y1="0" 
                x2="20" 
                y2="0" 
                stroke={activeColors[stripIndex % 3]} 
                strokeWidth="1"
                animate={{
                  opacity: [0.6, 0.3, 0.6]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: stripIndex * 0.1
                }}
              />
            </pattern>
            <rect 
              width="100%" 
              height="100%" 
              fill={`url(#fabric-pattern-${stripIndex})`} 
            />
          </svg>
        </motion.div>
      ))}

      {/* Floating thread particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 rounded-full"
          style={{
            height: Math.random() * 30 + 20,
            left: `${(i * 12) + 5}%`,
            background: activeColors[i % 3],
            opacity: 0.4
          }}
          animate={{
            y: [height + 50, -50],
            rotate: [0, 360],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}
