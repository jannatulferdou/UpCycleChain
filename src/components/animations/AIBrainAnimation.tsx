import { motion } from 'motion/react';
import { Brain, Cpu, Sparkles, Zap } from 'lucide-react';

export function AIBrainAnimation() {
  const nodes = [
    { x: 50, y: 20, delay: 0 },
    { x: 20, y: 50, delay: 0.2 },
    { x: 80, y: 50, delay: 0.4 },
    { x: 35, y: 80, delay: 0.6 },
    { x: 65, y: 80, delay: 0.8 },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto">
      {/* Central Brain Icon */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-2xl bg-gradient-to-br from-[#216E5A]/20 to-[#F29F05]/20 backdrop-blur-sm"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          boxShadow: [
            "0 0 20px rgba(33, 110, 90, 0.3)",
            "0 0 40px rgba(242, 159, 5, 0.4)",
            "0 0 20px rgba(33, 110, 90, 0.3)",
          ]
        }}
        transition={{ 
          scale: { duration: 0.8 },
          opacity: { duration: 0.8 },
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <Brain className="text-[#216E5A]" size={40} />
      </motion.div>

      {/* Neural Network Nodes */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        {/* Connections */}
        {nodes.map((node, i) => (
          <motion.line
            key={`line-${i}`}
            x1="50"
            y1="50"
            x2={node.x}
            y2={node.y}
            stroke="#216E5A"
            strokeWidth="1"
            strokeOpacity="0.3"
            strokeDasharray="2,2"
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: 1,
              strokeDashoffset: [0, -4]
            }}
            transition={{
              pathLength: { duration: 1, delay: node.delay },
              strokeDashoffset: {
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }
            }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r="3"
            fill="#F29F05"
            initial={{ scale: 0 }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              scale: { 
                duration: 1.5,
                delay: node.delay,
                repeat: Infinity,
                ease: "easeInOut"
              },
              opacity: {
                duration: 1.5,
                delay: node.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          />
        ))}
      </svg>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#F29F05]"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Corner Icons */}
      <motion.div
        className="absolute top-2 right-2"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Cpu className="text-[#7A5C3E]" size={16} />
      </motion.div>

      <motion.div
        className="absolute bottom-2 left-2"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Sparkles className="text-[#F29F05]" size={16} />
      </motion.div>

      <motion.div
        className="absolute bottom-2 right-2"
        animate={{
          x: [0, 5, 0],
          y: [0, -5, 0]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Zap className="text-[#1B9E77]" size={16} />
      </motion.div>
    </div>
  );
}
