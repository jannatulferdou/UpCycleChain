import { motion } from 'motion/react';
import { Trash2, Sparkles, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';

interface WasteToProductAnimationProps {
  size?: number;
  className?: string;
}

export function WasteToProductAnimation({ size = 300, className = '' }: WasteToProductAnimationProps) {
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

  const wasteColor = darkMode ? '#B8956A' : '#7A5C3E';
  const processColor = darkMode ? '#2ECC71' : '#216E5A';
  const productColor = darkMode ? '#FFB84D' : '#F29F05';

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size * 0.6 }}>
      <svg viewBox="0 0 300 180" className="w-full h-full">
        {/* Stage 1: Waste */}
        <g>
          <motion.circle
            cx="50"
            cy="90"
            r="35"
            fill={`${wasteColor}30`}
            stroke={wasteColor}
            strokeWidth="3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          />
          
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Trash2 
              x={50 - 12} 
              y={90 - 12} 
              size={24} 
              style={{ color: wasteColor }} 
            />
          </motion.g>
          
          <motion.text
            x="50"
            y="140"
            textAnchor="middle"
            className="text-xs"
            fill={wasteColor}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Textile Waste
          </motion.text>

          {/* Waste pile illustration */}
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={`waste-${i}`}
              cx={35 + i * 10}
              cy={100 + i * 5}
              r="4"
              fill={wasteColor}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
            />
          ))}
        </g>

        {/* Arrow 1 */}
        <motion.g
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.path
            d="M 90 90 L 120 90"
            stroke={processColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            animate={{
              strokeDasharray: ["0, 30", "30, 0"]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.path
            d="M 120 90 L 113 85 L 113 95 Z"
            fill={processColor}
            animate={{
              x: [0, 5, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.g>

        {/* Stage 2: Processing (AI Magic) */}
        <g>
          <motion.circle
            cx="150"
            cy="90"
            r="40"
            fill="url(#processingGradient)"
            stroke={processColor}
            strokeWidth="3"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ 
              scale: 1, 
              rotate: 0 
            }}
            transition={{ delay: 1, duration: 0.6, type: "spring" }}
          />

          <defs>
            <radialGradient id="processingGradient">
              <stop offset="0%" stopColor={`${processColor}40`} />
              <stop offset="100%" stopColor={`${processColor}10`} />
            </radialGradient>
          </defs>

          <motion.g
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ transformOrigin: '150px 90px' }}
          >
            <Sparkles 
              x={150 - 12} 
              y={90 - 12} 
              size={24} 
              style={{ color: processColor }} 
            />
          </motion.g>

          <motion.text
            x="150"
            y="140"
            textAnchor="middle"
            className="text-xs"
            fill={processColor}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            AI Processing
          </motion.text>

          {/* Processing particles */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.circle
              key={`process-${i}`}
              cx="150"
              cy="90"
              r="3"
              fill={productColor}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: [0, Math.cos((i * 60) * Math.PI / 180) * 50],
                y: [0, Math.sin((i * 60) * Math.PI / 180) * 50]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeOut"
              }}
            />
          ))}
        </g>

        {/* Arrow 2 */}
        <motion.g
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4 }}
        >
          <motion.path
            d="M 195 90 L 225 90"
            stroke={productColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            animate={{
              strokeDasharray: ["0, 30", "30, 0"]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear",
              delay: 0.75
            }}
          />
          <motion.path
            d="M 225 90 L 218 85 L 218 95 Z"
            fill={productColor}
            animate={{
              x: [0, 5, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.75
            }}
          />
        </motion.g>

        {/* Stage 3: Product */}
        <g>
          <motion.circle
            cx="250"
            cy="90"
            r="35"
            fill={`${productColor}30`}
            stroke={productColor}
            strokeWidth="3"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ type: "tween", duration: 0.5, ease: "easeOut" }}
          />

          <motion.g
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 1.8, type: "spring" }}
          >
            <ShoppingBag 
              x={250 - 12} 
              y={90 - 12} 
              size={24} 
              style={{ color: productColor }} 
            />
          </motion.g>

          <motion.text
            x="250"
            y="140"
            textAnchor="middle"
            className="text-xs"
            fill={productColor}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            Artisan Product
          </motion.text>

          {/* Success sparkles */}
          {[0, 1, 2, 3].map((i) => (
            <motion.g key={`sparkle-${i}`}>
              <motion.path
                d="M 0 -6 L 0 6 M -6 0 L 6 0"
                stroke={productColor}
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ 
                  opacity: 0,
                  scale: 0,
                  x: 240 + i * 8,
                  y: 70 - i * 5
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.5],
                  rotate: [0, 180]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: 2 + i * 0.3,
                  ease: "easeOut"
                }}
              />
            </motion.g>
          ))}
        </g>

        {/* Impact stats */}
        <motion.g
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
        >
          <rect
            x="90"
            y="20"
            width="120"
            height="35"
            rx="8"
            fill={`${processColor}10`}
            stroke={processColor}
            strokeWidth="2"
          />
          <text
            x="150"
            y="38"
            textAnchor="middle"
            className="text-xs"
            fill={processColor}
          >
            <tspan>♻️ 95% Waste Reduced</tspan>
          </text>
          <motion.text
            x="150"
            y="50"
            textAnchor="middle"
            className="text-xs"
            fill={productColor}
            animate={{
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            💰 100% Income to Artisans
          </motion.text>
        </motion.g>
      </svg>
    </div>
  );
}
