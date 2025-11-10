import { motion } from 'motion/react';
import { Users, CheckCircle2, Megaphone, BarChart3, Wallet, ArrowRight, Sparkles } from 'lucide-react';

export function ExecutionPipelineAnimation() {
  const phases = [
    { Icon: Users, color: '#216E5A', label: 'Recruit', delay: 0 },
    { Icon: CheckCircle2, color: '#7A5C3E', label: 'Validate', delay: 0.4 },
    { Icon: Megaphone, color: '#F29F05', label: 'Market', delay: 0.8 },
    { Icon: BarChart3, color: '#1B9E77', label: 'Metrics', delay: 1.2 },
    { Icon: Wallet, color: '#216E5A', label: 'Integrate', delay: 1.6 },
  ];

  return (
    <div className="relative h-64 w-full mx-auto overflow-hidden">
      {/* Pipeline Path */}
      <motion.div
        className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#216E5A] via-[#7A5C3E] via-[#F29F05] to-[#1B9E77]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        style={{ transformOrigin: 'left' }}
      />

      {/* Progress Flow */}
      <motion.div
        className="absolute top-24 left-0 h-1 bg-white shadow-lg"
        animate={{
          left: ['0%', '100%'],
          opacity: [0.8, 0.8, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 1
        }}
        style={{ width: '20%' }}
      />

      {/* Phase Icons */}
      <div className="flex justify-between px-8">
        {phases.map((phase, i) => {
          const Icon = phase.Icon;
          return (
            <div key={i} className="relative flex flex-col items-center" style={{ marginTop: '3rem' }}>
              {/* Icon Container */}
              <motion.div
                className="relative z-10 flex items-center justify-center rounded-full border-4 border-white shadow-lg"
                style={{
                  backgroundColor: phase.color,
                  width: '4rem',
                  height: '4rem'
                }}
                initial={{ scale: 0, y: 20 }}
                animate={{ 
                  scale: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.5,
                  delay: phase.delay,
                  type: "spring",
                  stiffness: 200
                }}
              >
                {/* Pulse Effect */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: phase.color }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: phase.delay + 0.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                    ease: "easeOut"
                  }}
                />

                <Icon className="text-white relative z-10" size={28} />

                {/* Completion Checkmark */}
                <motion.div
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#1B9E77] flex items-center justify-center border-2 border-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: phase.delay + 1.5
                  }}
                >
                  <CheckCircle2 size={14} className="text-white" />
                </motion.div>
              </motion.div>

              {/* Label */}
              <motion.p
                className="mt-3 text-center text-sm"
                style={{ color: phase.color }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: phase.delay + 0.2
                }}
              >
                {phase.label}
              </motion.p>

              {/* Sparkles */}
              {[...Array(3)].map((_, j) => {
                const angle = (j * 120) * (Math.PI / 180);
                return (
                  <motion.div
                    key={`sparkle-${i}-${j}`}
                    className="absolute"
                    style={{ top: '1rem', left: '2rem' }}
                    animate={{
                      x: Math.cos(angle) * 30,
                      y: Math.sin(angle) * 30,
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      delay: phase.delay + 1 + j * 0.2,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: "easeOut"
                    }}
                  >
                    <Sparkles size={12} className="text-[#F29F05]" />
                  </motion.div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Connecting Arrows */}
      {phases.slice(0, -1).map((_, i) => (
        <motion.div
          key={`arrow-${i}`}
          className="absolute top-24"
          style={{
            left: `${(i + 1) * 20 - 8}%`,
            transform: 'translateY(-50%)'
          }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.8 + i * 0.4
          }}
        >
          <motion.div
            animate={{
              x: [0, 5, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowRight size={20} className="text-[#6B7280]" />
          </motion.div>
        </motion.div>
      ))}

      {/* Progress Percentage */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-full px-6 py-2 shadow-lg border-2 border-[#216E5A]"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 0.5,
          delay: 2
        }}
      >
        <motion.p
          className="text-[#216E5A]"
          animate={{
            opacity: [1, 0.6, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          5-Phase Pipeline
        </motion.p>
      </motion.div>

      {/* Floating Success Icons */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`float-${i}`}
          className="absolute"
          style={{
            left: `${10 + i * 15}%`,
            top: '10%'
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: i * 0.5,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut"
          }}
        >
          <CheckCircle2 size={16} className="text-[#1B9E77]" />
        </motion.div>
      ))}
    </div>
  );
}
