import { motion } from 'motion/react';
import { Rocket, Star, Zap } from 'lucide-react';

export function RocketLaunchAnimation() {
  const stars = Array.from({ length: 12 }).map((_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2
  }));

  return (
    <div className="relative h-64 w-64 mx-auto overflow-hidden">
      {/* Background Stars */}
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Star size={8} className="text-[#F29F05] fill-[#F29F05]" />
        </motion.div>
      ))}

      {/* Launch Pad */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 h-2 bg-[#7A5C3E] rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Rocket */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
        initial={{ y: 0, scale: 1 }}
        animate={{ 
          y: -180,
          scale: 0.7
        }}
        transition={{
          duration: 3,
          delay: 1,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "easeInOut"
        }}
      >
        <motion.div
          className="relative"
          animate={{
            rotate: [-5, 5, -5]
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Rocket size={48} className="text-[#216E5A]" />
          
          {/* Rocket Flame */}
          <motion.div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2"
            animate={{
              scaleY: [0.8, 1.2, 0.8],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-6 h-8 bg-gradient-to-b from-[#F29F05] to-transparent rounded-b-full blur-sm" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Launch Smoke */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`smoke-${i}`}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#6B7280]/20 blur-md"
          animate={{
            y: [0, -50],
            x: [0, (i - 2) * 10],
            scale: [0, 1.5, 2],
            opacity: [0.6, 0.3, 0]
          }}
          transition={{
            duration: 2,
            delay: 1 + i * 0.2,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Energy Particles */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 45) * (Math.PI / 180);
        return (
          <motion.div
            key={`particle-${i}`}
            className="absolute bottom-16 left-1/2 -translate-x-1/2"
            animate={{
              x: Math.cos(angle) * 60,
              y: Math.sin(angle) * 60,
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 1.5,
              delay: 1 + i * 0.1,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeOut"
            }}
          >
            <Zap size={12} className="text-[#F29F05]" />
          </motion.div>
        );
      })}

      {/* Countdown Circle */}
      <motion.div
        className="absolute top-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <div className="w-16 h-16 rounded-full border-4 border-[#216E5A]/30 flex items-center justify-center">
          <motion.span
            className="text-2xl text-[#216E5A]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.3, repeat: 2 }}
          >
            3
          </motion.span>
        </div>
      </motion.div>

      {/* Success Burst */}
      <motion.div
        className="absolute top-4 left-1/2 -translate-x-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: [0, 1.5, 1],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 1,
          delay: 3.5,
          repeat: Infinity,
          repeatDelay: 4
        }}
      >
        <div className="w-16 h-16 rounded-full border-4 border-[#1B9E77]" />
      </motion.div>
    </div>
  );
}
