import { motion } from 'motion/react';
import { QrCode, Check } from 'lucide-react';
import { useEffect, useState } from 'react';

interface QRScanAnimationProps {
  size?: number;
  className?: string;
  showLabel?: boolean;
}

export function QRScanAnimation({ 
  size = 150, 
  className = '',
  showLabel = true 
}: QRScanAnimationProps) {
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
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        {/* QR Code container */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div 
            className="rounded-lg border-2 p-4 bg-white dark:bg-card"
            style={{ borderColor: primaryColor }}
          >
            <QrCode size={size * 0.6} style={{ color: primaryColor }} />
          </div>
        </motion.div>

        {/* Corner brackets */}
        {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((position, i) => {
          const isTop = position.includes('top');
          const isBottom = position.includes('bottom');
          const isLeft = position.includes('left');
          const isRight = position.includes('right');
          
          return (
            <motion.div
              key={i}
              className={`absolute ${position} w-8 h-8`}
              style={{
                borderWidth: '0',
                borderStyle: 'solid',
                borderTopWidth: isTop ? '3px' : '0',
                borderBottomWidth: isBottom ? '3px' : '0',
                borderLeftWidth: isLeft ? '3px' : '0',
                borderRightWidth: isRight ? '3px' : '0',
                borderTopColor: isTop ? accentColor : 'transparent',
                borderBottomColor: isBottom ? accentColor : 'transparent',
                borderLeftColor: isLeft ? accentColor : 'transparent',
                borderRightColor: isRight ? accentColor : 'transparent',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            />
          );
        })}

        {/* Scanning line */}
        <motion.div
          className="absolute left-0 right-0 h-1 shadow-lg"
          style={{ 
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
            boxShadow: `0 0 10px ${accentColor}`
          }}
          animate={{
            top: ['0%', '100%', '0%']
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Scan waves */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-lg border-2"
            style={{ borderColor: accentColor }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: [0.5, 0],
              scale: [1, 1.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeOut"
            }}
          />
        ))}

        {/* Success checkmark */}
        <motion.div
          className="absolute -top-2 -right-2 rounded-full p-2 shadow-lg"
          style={{ backgroundColor: primaryColor }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ 
            scale: [0, 1.2, 1],
            rotate: 0
          }}
          transition={{ type: "tween", duration: 0.45, ease: "easeOut" }}
        >
          <Check className="text-white" size={20} />
        </motion.div>

        {/* Data particles emerging */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 rounded-full"
            style={{ 
              backgroundColor: accentColor,
              left: '50%',
              top: '50%'
            }}
            animate={{
              x: [0, (Math.cos((i * 60) * Math.PI / 180) * size * 0.8)],
              y: [0, (Math.sin((i * 60) * Math.PI / 180) * size * 0.8)],
              opacity: [1, 0],
              scale: [1, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {showLabel && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm" style={{ color: primaryColor }}>
            Blockchain Verified ✓
          </p>
        </motion.div>
      )}
    </div>
  );
}