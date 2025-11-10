import { motion } from 'motion/react';

export function ArtisanWorkAnimation() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-[#7A5C3E]/5 to-[#F29F05]/5">
      {/* Artisan character */}
      <motion.div 
        className="absolute bottom-10 left-20"
        animate={{ 
          y: [0, -5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg width="100" height="120" viewBox="0 0 100 120">
          {/* Head */}
          <circle cx="50" cy="25" r="18" fill="#7A5C3E" />
          <circle cx="45" cy="22" r="3" fill="#1B1B1B" />
          <circle cx="55" cy="22" r="3" fill="#1B1B1B" />
          <path d="M45 30 Q50 33 55 30" stroke="#1B1B1B" strokeWidth="2" fill="none" />
          
          {/* Body */}
          <rect x="35" y="40" width="30" height="40" rx="8" fill="#F29F05" />
          
          {/* Arms */}
          <motion.rect 
            x="25" 
            y="45" 
            width="12" 
            height="30" 
            rx="6" 
            fill="#F29F05"
            animate={{ rotate: [0, -15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: "31px 45px" }}
          />
          <motion.rect 
            x="63" 
            y="45" 
            width="12" 
            height="30" 
            rx="6" 
            fill="#F29F05"
            animate={{ rotate: [0, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: "69px 45px" }}
          />
          
          {/* Legs */}
          <rect x="40" y="78" width="8" height="30" rx="4" fill="#7A5C3E" />
          <rect x="52" y="78" width="8" height="30" rx="4" fill="#7A5C3E" />
          
          {/* Tool in hand */}
          <motion.line
            x1="25"
            y1="70"
            x2="15"
            y2="80"
            stroke="#216E5A"
            strokeWidth="3"
            animate={{ rotate: [0, -20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: "25px 70px" }}
          />
        </svg>
      </motion.div>

      {/* Fabric pieces being created */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ scale: 0, rotate: 0 }}
            animate={{ 
              scale: [0, 1, 1],
              x: [0, 50 + i * 20],
              y: [0, -30 - i * 15],
              rotate: [0, 360],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeOut"
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40">
              <rect x="5" y="5" width="30" height="30" rx="3" fill={['#216E5A', '#F29F05', '#7A5C3E'][i]} />
              <path d="M10 10 L30 30 M30 10 L10 30" stroke="white" strokeWidth="2" opacity="0.5" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Sparkles around workspace */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3
          }}
        >
          <span className="text-2xl">✨</span>
        </motion.div>
      ))}
    </div>
  );
}
