import { motion } from 'motion/react';

export function PaymentFlowAnimation() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2ECC71]/5 to-[#F29F05]/5">
      {/* Mobile phones */}
      <div className="absolute left-16 top-1/2 -translate-y-1/2">
        <svg width="80" height="120" viewBox="0 0 80 120">
          {/* Phone body */}
          <rect x="10" y="5" width="60" height="110" rx="8" fill="#216E5A" />
          <rect x="15" y="15" width="50" height="80" rx="4" fill="#2ECC71" opacity="0.2" />
          
          {/* Screen content - bKash logo */}
          <motion.circle
            cx="40"
            cy="50"
            r="15"
            fill="#E74C3C"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <text x="40" y="58" fontSize="20" textAnchor="middle" fill="white" fontWeight="bold">৳</text>
          
          {/* Notification */}
          <motion.circle
            cx="60"
            cy="20"
            r="8"
            fill="#F29F05"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <text x="60" y="24" fontSize="10" textAnchor="middle" fill="white" fontWeight="bold">!</text>
          
          {/* Home button */}
          <circle cx="40" cy="103" r="5" fill="#216E5A" opacity="0.5" />
        </svg>
      </div>

      {/* Money transfer animation */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute left-28 top-1/2"
          initial={{ x: 0, y: -10, opacity: 0 }}
          animate={{
            x: [0, 200],
            y: [-10 + i * 5, -10 + i * 5],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut"
          }}
        >
          <svg width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="12" fill="#F29F05" />
            <text x="15" y="19" fontSize="12" textAnchor="middle" fill="white" fontWeight="bold">৳</text>
          </svg>
        </motion.div>
      ))}

      {/* Receiving wallet/account */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2">
        <motion.svg 
          width="100" 
          height="80" 
          viewBox="0 0 100 80"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Wallet */}
          <rect x="10" y="15" width="80" height="50" rx="8" fill="#7A5C3E" />
          <rect x="15" y="20" width="70" height="40" rx="6" fill="#F29F05" opacity="0.3" />
          
          {/* Wallet clasp */}
          <circle cx="80" cy="40" r="8" fill="#216E5A" />
          <circle cx="80" cy="40" r="4" fill="white" opacity="0.5" />
          
          {/* Bills inside */}
          <motion.rect
            x="25"
            y="30"
            width="40"
            height="8"
            rx="2"
            fill="#2ECC71"
            animate={{ y: [30, 25, 30] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.rect
            x="25"
            y="40"
            width="40"
            height="8"
            rx="2"
            fill="#2ECC71"
            animate={{ y: [40, 35, 40] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
          />
        </motion.svg>
      </div>

      {/* Success checkmark */}
      <motion.div
        className="absolute top-8 left-1/2 -translate-x-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1.2, 1],
          opacity: [0, 1, 1],
        }}
        transition={{ type: "tween", duration: 0.45, ease: "easeOut" }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="25" fill="#2ECC71" opacity="0.2" />
          <circle cx="30" cy="30" r="20" fill="#2ECC71" />
          <path d="M20 30 L26 36 L40 22" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* Floating currency symbols */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          style={{
            left: `${20 + i * 15}%`,
            bottom: '20%'
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2
          }}
        >
          ৳
        </motion.div>
      ))}
    </div>
  );
}
