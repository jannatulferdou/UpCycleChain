import { motion } from 'motion/react';
import { Wallet, Smartphone, DollarSign, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MoneyFlowAnimationProps {
  size?: number;
  className?: string;
}

export function MoneyFlowAnimation({ size = 200, className = '' }: MoneyFlowAnimationProps) {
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
  const accentColor = darkMode ? '#FFB84D' : '#F29F05';

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Platform/Source */}
      <motion.div
        className="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-xl shadow-lg backdrop-blur-sm"
        style={{ backgroundColor: `${primaryColor}20`, border: `2px solid ${primaryColor}` }}
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Wallet size={32} style={{ color: primaryColor }} />
      </motion.div>

      {/* Artisan/Phone destination */}
      <motion.div
        className="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-xl shadow-lg backdrop-blur-sm"
        style={{ backgroundColor: `${primaryColor}20`, border: `2px solid ${primaryColor}` }}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Smartphone size={32} style={{ color: primaryColor }} />
      </motion.div>

      {/* Flowing path */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 200 200"
        style={{ overflow: 'visible' }}
      >
        <motion.path
          d="M 50 100 Q 100 60, 150 100"
          fill="none"
          stroke={primaryColor}
          strokeWidth="3"
          strokeDasharray="8 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: 1, 
            opacity: 0.3,
          }}
          transition={{ duration: 1, delay: 0.4 }}
        />
      </svg>

      {/* Money coins flowing */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={`coin-${i}`}
          className="absolute rounded-full shadow-lg flex items-center justify-center"
          style={{
            width: 32,
            height: 32,
            backgroundColor: accentColor,
            border: `2px solid ${primaryColor}`
          }}
          initial={{ 
            left: 50,
            top: size / 2 - 16,
            scale: 0
          }}
          animate={{
            left: [50, size / 2 - 16, size - 82],
            top: [
              size / 2 - 16, 
              (size / 2 - 16) - (size * 0.2),
              size / 2 - 16
            ],
            scale: [0, 1, 1, 1, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        >
          <DollarSign size={16} style={{ color: primaryColor }} />
        </motion.div>
      ))}

      {/* Progress indicator */}
      <motion.div
        className="absolute top-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full shadow-md backdrop-blur-sm flex items-center gap-2"
        style={{ backgroundColor: `${primaryColor}20`, border: `1px solid ${primaryColor}` }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <TrendingUp size={16} style={{ color: accentColor }} />
        <motion.span
          className="text-xs"
          style={{ color: primaryColor }}
          animate={{
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        >
          Instant Payout
        </motion.span>
      </motion.div>

      {/* Amount counter */}
      <motion.div
        className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg shadow-md backdrop-blur-sm"
        style={{ backgroundColor: `${accentColor}40`, border: `1px solid ${accentColor}` }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
      >
        <motion.div
          className="flex items-center gap-1"
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          <span style={{ color: primaryColor }}>৳</span>
          <motion.span
            style={{ color: primaryColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Array.from('450').map((digit, idx) => (
              <motion.span
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 + idx * 0.1 }}
              >
                {digit}
              </motion.span>
            ))}
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Success particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            backgroundColor: accentColor,
            right: size / 4,
            top: size / 2
          }}
          animate={{
            x: [0, (Math.cos((i * 45) * Math.PI / 180) * 30)],
            y: [0, (Math.sin((i * 45) * Math.PI / 180) * 30)],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: 2 + i * 0.1,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
}
