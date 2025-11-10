import { motion } from 'motion/react';

export function ProductCreationAnimation() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#216E5A]/5 to-[#2ECC71]/5">
      {/* Factory/workshop building */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
        <svg width="200" height="120" viewBox="0 0 200 120">
          {/* Building */}
          <rect x="30" y="40" width="140" height="80" fill="#7A5C3E" opacity="0.3" />
          <rect x="35" y="45" width="130" height="70" fill="#7A5C3E" />
          
          {/* Windows */}
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <motion.rect
                key={`${row}-${col}`}
                x={50 + col * 25}
                y={55 + row * 18}
                width="15"
                height="12"
                fill="#F29F05"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: (row * 4 + col) * 0.1
                }}
              />
            ))
          )}
          
          {/* Door */}
          <rect x="85" y="85" width="30" height="30" rx="2" fill="#216E5A" />
        </svg>
      </div>

      {/* Raw materials going in */}
      <motion.div
        className="absolute top-20 left-10"
        animate={{
          x: [0, 150],
          opacity: [1, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30">
          <rect x="5" y="5" width="20" height="20" fill="#6B7280" opacity="0.5" />
          <text x="15" y="20" fontSize="12" textAnchor="middle">📦</text>
        </svg>
      </motion.div>

      {/* Finished products coming out */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute top-20 right-10"
          initial={{ x: -150, opacity: 0 }}
          animate={{
            x: [0, 100],
            y: [-20 * i, 50 - 20 * i],
            opacity: [0, 1, 1, 0],
            rotate: [0, 180]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "easeOut"
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40">
            <rect x="5" y="10" width="30" height="25" rx="3" fill={['#216E5A', '#F29F05', '#2ECC71'][i]} />
            <rect x="15" y="5" width="10" height="8" rx="2" fill={['#216E5A', '#F29F05', '#2ECC71'][i]} />
            <circle cx="20" cy="20" r="8" fill="white" opacity="0.3" />
            <path d="M16 20 L19 23 L24 17" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </motion.div>
      ))}

      {/* Conveyor belt */}
      <motion.div 
        className="absolute bottom-8 left-0 w-full h-2 bg-[#7A5C3E]/20"
        style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #7A5C3E 0px, #7A5C3E 20px, transparent 20px, transparent 40px)',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '40px 0px']
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Progress indicator */}
      <motion.div
        className="absolute top-10 left-1/2 -translate-x-1/2"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="25" stroke="#216E5A" strokeWidth="4" fill="none" opacity="0.2" />
          <motion.circle
            cx="30"
            cy="30"
            r="25"
            stroke="#216E5A"
            strokeWidth="4"
            fill="none"
            strokeDasharray="157"
            initial={{ strokeDashoffset: 157 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <text x="30" y="35" fontSize="14" textAnchor="middle" fill="#216E5A" fontWeight="bold">⚙️</text>
        </svg>
      </motion.div>
    </div>
  );
}
