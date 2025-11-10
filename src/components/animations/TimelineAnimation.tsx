import { motion } from 'motion/react';
import { Calendar, CheckCircle, Clock, Flag } from 'lucide-react';

export function TimelineAnimation() {
  const phases = [
    { color: '#216E5A', delay: 0 },
    { color: '#7A5C3E', delay: 0.3 },
    { color: '#F29F05', delay: 0.6 },
    { color: '#1B9E77', delay: 0.9 },
    { color: '#216E5A', delay: 1.2 },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto overflow-hidden">
      {/* Timeline Base Line */}
      <motion.div
        className="absolute left-1/2 top-8 bottom-8 w-1 bg-[#216E5A]/20 -translate-x-1/2"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{ transformOrigin: 'top' }}
      />

      {/* Timeline Active Line */}
      <motion.div
        className="absolute left-1/2 top-8 w-1 bg-gradient-to-b from-[#216E5A] via-[#7A5C3E] to-[#1B9E77] -translate-x-1/2"
        initial={{ height: 0 }}
        animate={{ height: '80%' }}
        transition={{ 
          duration: 2,
          delay: 0.5,
          repeat: Infinity,
          repeatType: 'reverse',
          repeatDelay: 1,
          ease: "easeInOut" 
        }}
      />

      {/* Timeline Dots */}
      {phases.map((phase, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
          style={{ 
            top: `${20 + i * 15}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1.2, 1],
            opacity: 1
          }}
          transition={{
            duration: 0.5,
            delay: phase.delay,
            repeat: Infinity,
            repeatDelay: 4,
            ease: "easeOut"
          }}
        >
          {/* Outer Ring */}
          <motion.div
            className="absolute w-12 h-12 rounded-full border-2"
            style={{ borderColor: phase.color }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0]
            }}
            transition={{
              duration: 2,
              delay: phase.delay + 0.3,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeOut"
            }}
          />

          {/* Inner Dot */}
          <motion.div
            className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
            style={{ backgroundColor: phase.color }}
            animate={{
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 1,
              delay: phase.delay,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut"
            }}
          >
            {i === 0 && <Calendar size={16} className="text-white" />}
            {i === phases.length - 1 && <Flag size={16} className="text-white" />}
            {i > 0 && i < phases.length - 1 && (
              <motion.div
                animate={{
                  opacity: [0, 1]
                }}
                transition={{
                  duration: 0.3,
                  delay: phase.delay + 1
                }}
              >
                <CheckCircle size={16} className="text-white" />
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      ))}

      {/* Flowing Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
          style={{
            backgroundColor: i % 2 === 0 ? '#216E5A' : '#F29F05',
            top: '10%'
          }}
          animate={{
            y: [0, 180],
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Clock Icon */}
      <motion.div
        className="absolute top-2 left-1/2 -translate-x-1/2"
        animate={{
          rotate: [0, 360]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Clock size={24} className="text-[#216E5A]" />
      </motion.div>

      {/* Progress Text */}
      <motion.div
        className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center"
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <p className="text-xs text-[#216E5A]">10 Weeks</p>
      </motion.div>

      {/* Completion Checkmarks */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`check-${i}`}
          className="absolute right-4"
          style={{ top: `${30 + i * 20}%` }}
          initial={{ x: -20, opacity: 0 }}
          animate={{ 
            x: 0, 
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 1.5,
            delay: 2 + i * 0.3,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeOut"
          }}
        >
          <CheckCircle size={16} className="text-[#1B9E77]" />
        </motion.div>
      ))}
    </div>
  );
}
