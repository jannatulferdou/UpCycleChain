import { motion } from 'motion/react';
import { Recycle, Shirt, Package, Coins } from 'lucide-react';

interface CircularFlowAnimationProps {
  size?: 'sm' | 'md' | 'lg';
}

export function CircularFlowAnimation({ size = 'md' }: CircularFlowAnimationProps) {
  const sizeMap = {
    sm: 200,
    md: 300,
    lg: 400
  };
  
  const iconSize = {
    sm: 24,
    md: 32,
    lg: 40
  };

  const dimension = sizeMap[size];
  const radius = dimension / 2.5;
  const center = dimension / 2;

  // Calculate positions for 4 icons in a circle
  const positions = [
    { x: center + radius, y: center, icon: Package, label: 'Waste', color: '#7A5C3E' }, // Right
    { x: center, y: center - radius, icon: Recycle, label: 'Process', color: '#216E5A' }, // Top
    { x: center - radius, y: center, icon: Shirt, label: 'Product', color: '#F29F05' }, // Left
    { x: center, y: center + radius, icon: Coins, label: 'Income', color: '#2ECC71' } // Bottom
  ];

  return (
    <div className="relative" style={{ width: dimension, height: dimension }}>
      {/* Central circle */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#216E5A]/20 to-[#F29F05]/20 dark:from-[#2ECC71]/20 dark:to-[#FFB84D]/20"
        style={{ width: dimension * 0.4, height: dimension * 0.4 }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          },
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Recycle className="text-[#216E5A] dark:text-[#2ECC71]" size={iconSize[size]} />
        </div>
      </motion.div>

      {/* Circular path */}
      <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="8 8"
          className="text-[#216E5A]/30 dark:text-[#2ECC71]/30"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            rotate: 360
          }}
          transition={{
            pathLength: { duration: 2, ease: "easeInOut" },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" }
          }}
        />
      </svg>

      {/* Animated dots traveling along the circle */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-[#F29F05] dark:bg-[#FFB84D] shadow-lg"
          animate={{
            x: [
              center + radius,
              center,
              center - radius,
              center,
              center + radius
            ],
            y: [
              center,
              center - radius,
              center,
              center + radius,
              center
            ]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
            delay: i * 1
          }}
          style={{
            left: -6,
            top: -6
          }}
        />
      ))}

      {/* Icons at positions */}
      {positions.map((pos, index) => {
        const Icon = pos.icon;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: pos.x,
              top: pos.y,
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: index * 0.2,
              duration: 0.5,
              type: "spring",
              stiffness: 200
            }}
          >
            <motion.div
              className="flex flex-col items-center gap-2"
              whileHover={{ scale: 1.1 }}
              animate={{
                y: [0, -8, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.5,
                ease: "easeInOut"
              }}
            >
              <div 
                className="p-3 rounded-full shadow-lg backdrop-blur-sm"
                style={{ 
                  backgroundColor: `${pos.color}20`,
                  border: `2px solid ${pos.color}`
                }}
              >
                <Icon size={iconSize[size] * 0.6} style={{ color: pos.color }} />
              </div>
              <span className="text-xs font-medium" style={{ color: pos.color }}>
                {pos.label}
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
