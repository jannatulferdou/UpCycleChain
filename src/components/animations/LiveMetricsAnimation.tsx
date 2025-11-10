import { motion } from 'motion/react';

export function LiveMetricsAnimation() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#216E5A]/5 to-[#2ECC71]/5">
      {/* Dashboard screen */}
      <div className="absolute inset-4 rounded-xl bg-gradient-to-br from-[#216E5A]/10 to-[#2ECC71]/10 border-2 border-[#216E5A]/20">
        {/* Animated bars */}
        <div className="absolute bottom-8 left-8 right-8 flex items-end justify-around gap-2">
          {[65, 45, 80, 55, 90, 70, 60].map((height, i) => (
            <motion.div
              key={i}
              className="w-full rounded-t-lg"
              style={{
                background: `linear-gradient(to top, ${['#216E5A', '#F29F05', '#2ECC71', '#7A5C3E'][i % 4]}, ${['#216E5A', '#F29F05', '#2ECC71', '#7A5C3E'][i % 4]}dd)`
              }}
              initial={{ height: 0 }}
              animate={{ 
                height: `${height}%`,
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: i * 0.1,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Floating metric cards */}
        {[
          { icon: '📊', color: '#216E5A', x: 10, y: 10 },
          { icon: '💰', color: '#F29F05', x: 150, y: 10 },
          { icon: '👥', color: '#2ECC71', x: 280, y: 10 },
        ].map((metric, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 rounded-lg shadow-lg flex items-center justify-center text-2xl"
            style={{
              left: metric.x,
              top: metric.y,
              backgroundColor: `${metric.color}20`,
              border: `2px solid ${metric.color}40`
            }}
            animate={{
              y: [0, -8, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3
            }}
          >
            {metric.icon}
          </motion.div>
        ))}

        {/* Animated line graph */}
        <motion.svg
          className="absolute top-16 right-8 opacity-30"
          width="140"
          height="80"
          viewBox="0 0 140 80"
        >
          <motion.path
            d="M 0 60 Q 20 40, 40 45 T 80 30 T 120 35 T 140 25"
            stroke="#216E5A"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <circle r="4" fill="#F29F05">
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              path="M 0 60 Q 20 40, 40 45 T 80 30 T 120 35 T 140 25"
            />
          </circle>
        </motion.svg>

        {/* Pulse rings */}
        <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#2ECC71]"
              initial={{ width: 20, height: 20, opacity: 0.8 }}
              animate={{
                width: [20, 100],
                height: [20, 100],
                opacity: [0.8, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.6,
                ease: "easeOut"
              }}
            />
          ))}
          <div className="w-5 h-5 rounded-full bg-[#2ECC71] relative z-10" />
        </motion.div>

        {/* Data particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#F29F05]"
            style={{
              left: `${Math.random() * 90 + 5}%`,
              top: `${Math.random() * 80 + 10}%`
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#216E5A]" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#216E5A]" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#216E5A]" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#216E5A]" />
    </div>
  );
}
