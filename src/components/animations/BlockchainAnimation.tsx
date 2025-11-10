import { motion } from 'motion/react';
import { Link, Shield, Lock, CheckCircle } from 'lucide-react';

export function BlockchainAnimation() {
  const blocks = [
    { delay: 0, color: '#216E5A' },
    { delay: 0.3, color: '#F29F05' },
    { delay: 0.6, color: '#7A5C3E' },
    { delay: 0.9, color: '#1B9E77' },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto flex items-center justify-center">
      {/* Blockchain Blocks */}
      <div className="flex items-center gap-2">
        {blocks.map((block, index) => (
          <div key={index} className="relative">
            {/* Block */}
            <motion.div
              className="w-12 h-12 rounded-lg border-2 flex items-center justify-center shadow-lg bg-white dark:bg-card"
              style={{ borderColor: block.color }}
              initial={{ 
                y: -50, 
                opacity: 0,
                rotateY: -90 
              }}
              animate={{ 
                y: 0, 
                opacity: 1,
                rotateY: 0
              }}
              transition={{
                duration: 0.6,
                delay: block.delay,
                type: "spring",
                stiffness: 200
              }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 3,
                  delay: block.delay,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Lock size={20} style={{ color: block.color }} />
              </motion.div>
            </motion.div>

            {/* Block Number */}
            <motion.div
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono"
              style={{ color: block.color }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: block.delay + 0.3 }}
            >
              #{index + 1}
            </motion.div>

            {/* Connection Chain */}
            {index < blocks.length - 1 && (
              <motion.div
                className="absolute top-1/2 -right-2 w-2 h-0.5"
                style={{ backgroundColor: blocks[index + 1].color }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.4,
                  delay: blocks[index + 1].delay - 0.1
                }}
              />
            )}

            {/* Verification Check */}
            <motion.div
              className="absolute -top-2 -right-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.3,
                delay: block.delay + 0.5,
                type: "spring",
                stiffness: 300
              }}
            >
              <div className="w-5 h-5 rounded-full bg-[#1B9E77] flex items-center justify-center">
                <CheckCircle size={12} className="text-white" />
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Animated Shield */}
      <motion.div
        className="absolute top-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ 
          y: 0, 
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 1.2
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Shield className="text-[#1B9E77]" size={24} />
        </motion.div>
      </motion.div>

      {/* Data Flow Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-[#F29F05]"
          style={{
            left: `${10 + (i % 4) * 20}%`,
            top: '50%',
          }}
          animate={{
            x: [0, 200],
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Ambient Security Glow */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#1B9E77]/5 blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Link Icon */}
      <motion.div
        className="absolute bottom-8"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Link className="text-[#216E5A]" size={20} />
      </motion.div>
    </div>
  );
}
