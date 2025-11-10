import { motion } from 'motion/react';

export function SalesFlowAnimation() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#216E5A]/5 to-[#F29F05]/5">
      {/* Coins falling */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ x: Math.random() * 300 + 50, y: -50 }}
          animate={{ 
            y: 300,
            rotate: 360,
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "linear"
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="#F29F05" opacity="0.3" />
            <circle cx="20" cy="20" r="15" fill="#F29F05" />
            <text x="20" y="25" fontSize="16" fontWeight="bold" textAnchor="middle" fill="white">৳</text>
          </svg>
        </motion.div>
      ))}
      
      {/* Shopping cart */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{
          x: [-20, 20, -20],
          rotate: [-5, 5, -5]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80">
          <rect x="20" y="30" width="40" height="30" rx="5" fill="#216E5A" opacity="0.3" />
          <rect x="22" y="32" width="36" height="26" rx="4" fill="#216E5A" />
          <circle cx="32" cy="65" r="4" fill="#7A5C3E" />
          <circle cx="48" cy="65" r="4" fill="#7A5C3E" />
          <path d="M20 25 L25 30 L55 30" stroke="#216E5A" strokeWidth="3" fill="none" />
          
          {/* Items in cart */}
          <motion.circle
            cx="30"
            cy="42"
            r="3"
            fill="#F29F05"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <motion.circle
            cx="40"
            cy="42"
            r="3"
            fill="#2ECC71"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          />
          <motion.circle
            cx="50"
            cy="42"
            r="3"
            fill="#F29F05"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
          />
        </svg>
      </motion.div>

      {/* Revenue graph in background */}
      <motion.svg 
        className="absolute bottom-0 left-0 w-full h-32 opacity-20"
        viewBox="0 0 400 100"
      >
        <motion.path
          d="M0,80 L50,70 L100,60 L150,50 L200,40 L250,35 L300,30 L350,25 L400,20"
          stroke="#216E5A"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.svg>
    </div>
  );
}
