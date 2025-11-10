import { motion } from 'motion/react';

export function SettingsGearAnimation() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#6B7280]/5 to-[#216E5A]/5">
      {/* Large gear */}
      <motion.div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="#216E5A" opacity="0.2" />
          <circle cx="60" cy="60" r="30" fill="#216E5A" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              x="55"
              y="10"
              width="10"
              height="20"
              rx="2"
              fill="#216E5A"
              transform={`rotate(${angle} 60 60)`}
            />
          ))}
          <circle cx="60" cy="60" r="15" fill="#FAFAF9" />
        </svg>
      </motion.div>

      {/* Medium gear */}
      <motion.div
        className="absolute top-1/2 right-1/3 -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: -360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <svg width="90" height="90" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r="37" fill="#F29F05" opacity="0.2" />
          <circle cx="45" cy="45" r="22" fill="#F29F05" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <rect
              key={angle}
              x="40"
              y="8"
              width="10"
              height="15"
              rx="2"
              fill="#F29F05"
              transform={`rotate(${angle} 45 45)`}
            />
          ))}
          <circle cx="45" cy="45" r="12" fill="#FAFAF9" />
        </svg>
      </motion.div>

      {/* Small gear */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="25" fill="#7A5C3E" opacity="0.2" />
          <circle cx="30" cy="30" r="15" fill="#7A5C3E" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <rect
              key={angle}
              x="27"
              y="5"
              width="6"
              height="10"
              rx="1"
              fill="#7A5C3E"
              transform={`rotate(${angle} 30 30)`}
            />
          ))}
          <circle cx="30" cy="30" r="8" fill="#FAFAF9" />
        </svg>
      </motion.div>

      {/* Settings icons floating */}
      <motion.div
        className="absolute top-8 left-8"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" fill="#2ECC71" opacity="0.2" />
          <path d="M20 12 L20 28 M12 20 L28 20" stroke="#2ECC71" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute top-8 right-8"
        animate={{
          y: [0, -10, 0],
          rotate: [0, -5, 5, 0]
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" fill="#F29F05" opacity="0.2" />
          <rect x="12" y="18" width="16" height="4" rx="2" fill="#F29F05" />
          <circle cx="22" cy="20" r="5" fill="#F29F05" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-16"
        animate={{
          y: [0, -10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" fill="#216E5A" opacity="0.2" />
          <rect x="12" y="12" width="16" height="16" rx="2" fill="none" stroke="#216E5A" strokeWidth="2" />
          <path d="M16 20 L18 22 L24 16" stroke="#216E5A" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>

      {/* Connection lines */}
      <motion.svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 250">
        <motion.path
          d="M 130 125 Q 200 125 265 125"
          stroke="#216E5A"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
          animate={{ strokeDashoffset: [0, -10] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          opacity="0.3"
        />
      </motion.svg>
    </div>
  );
}
