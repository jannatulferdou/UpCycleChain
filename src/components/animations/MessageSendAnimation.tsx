import { motion } from 'motion/react';
import { Mail, Send, MessageSquare, Check, Heart, Sparkles } from 'lucide-react';

export function MessageSendAnimation() {
  return (
    <div className="relative h-64 w-64 mx-auto overflow-hidden">
      {/* Person Icon (Sender) */}
      <motion.div
        className="absolute bottom-12 left-8 w-16 h-16 rounded-full bg-[#216E5A]/10 border-2 border-[#216E5A] flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <MessageSquare size={24} className="text-[#216E5A]" />
        </motion.div>
      </motion.div>

      {/* Person Icon (Receiver) */}
      <motion.div
        className="absolute top-12 right-8 w-16 h-16 rounded-full bg-[#7A5C3E]/10 border-2 border-[#7A5C3E] flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            delay: 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Mail size={24} className="text-[#7A5C3E]" />
        </motion.div>
      </motion.div>

      {/* Flying Messages */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`message-${i}`}
          className="absolute bottom-16 left-16"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            x: [0, 130],
            y: [0, -100],
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 2.5,
            delay: i * 1.2,
            repeat: Infinity,
            repeatDelay: 1,
            ease: "easeInOut"
          }}
        >
          {/* Envelope */}
          <div className="relative w-10 h-8 bg-white border-2 border-[#F29F05] rounded shadow-lg">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-0.5 bg-[#F29F05]" />
            </div>
            {/* Envelope Flap */}
            <div className="absolute -top-2 left-0 right-0 h-4 bg-[#F29F05] rounded-t" style={{
              clipPath: 'polygon(0 0, 50% 100%, 100% 0)'
            }} />
          </div>

          {/* Send Icon on Envelope */}
          <motion.div
            className="absolute top-1 right-1"
            animate={{
              rotate: [0, 360]
            }}
            transition={{
              duration: 1,
              delay: i * 1.2 + 0.5,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "linear"
            }}
          >
            <Send size={10} className="text-[#F29F05]" />
          </motion.div>
        </motion.div>
      ))}

      {/* Dotted Connection Line */}
      <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
        <motion.path
          d="M 80 200 Q 140 140 210 80"
          stroke="#216E5A"
          strokeWidth="2"
          strokeDasharray="5,5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: 1,
            opacity: 0.3
          }}
          transition={{
            duration: 1.5,
            ease: "easeInOut"
          }}
        />
      </svg>

      {/* Success Check */}
      <motion.div
        className="absolute top-8 right-4 w-8 h-8 rounded-full bg-[#1B9E77] flex items-center justify-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1.2, 1],
          opacity: [0, 1, 1]
        }}
        transition={{
          duration: 0.5,
          delay: 2.5,
          repeat: Infinity,
          repeatDelay: 2
        }}
      >
        <Check size={16} className="text-white" />
      </motion.div>

      {/* Sparkles around sender */}
      {[...Array(4)].map((_, i) => {
        const angle = (i * 90) * (Math.PI / 180);
        return (
          <motion.div
            key={`sparkle-sender-${i}`}
            className="absolute bottom-20 left-16"
            animate={{
              x: Math.cos(angle) * 25,
              y: Math.sin(angle) * 25,
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeOut"
            }}
          >
            <Sparkles size={12} className="text-[#F29F05]" />
          </motion.div>
        );
      })}

      {/* Hearts around receiver */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute top-16 right-16"
          animate={{
            y: [0, -30],
            x: [(i - 1) * 10, (i - 1) * 15],
            opacity: [0, 1, 0],
            scale: [0, 1, 0.5]
          }}
          transition={{
            duration: 2,
            delay: 2.5 + i * 0.3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeOut"
          }}
        >
          <Heart size={12} className="text-[#F29F05] fill-[#F29F05]" />
        </motion.div>
      ))}

      {/* Circular Waves from Sender */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`wave-${i}`}
          className="absolute bottom-20 left-16 w-8 h-8 rounded-full border-2 border-[#216E5A]"
          animate={{
            scale: [1, 3],
            opacity: [0.6, 0]
          }}
          transition={{
            duration: 2,
            delay: i * 0.7,
            repeat: Infinity,
            repeatDelay: 0.5,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Notification Badge */}
      <motion.div
        className="absolute top-8 right-4 w-6 h-6 rounded-full bg-[#F29F05] border-2 border-white flex items-center justify-center"
        animate={{
          scale: [0, 1.2, 1],
          opacity: [0, 1, 1]
        }}
        transition={{
          duration: 0.5,
          delay: 2.8,
          repeat: Infinity,
          repeatDelay: 2
        }}
      >
        <motion.span
          className="text-white text-xs"
          animate={{
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 0.5,
            delay: 3,
            repeat: Infinity,
            repeatDelay: 2
          }}
        >
          1
        </motion.span>
      </motion.div>

      {/* Central Text */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0.5, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 1
        }}
      >
        <p className="text-xs text-[#6B7280] whitespace-nowrap">Connecting...</p>
      </motion.div>
    </div>
  );
}
