import { motion } from 'motion/react';
import { Globe, MapPin, Radio } from 'lucide-react';

export function GlobeNetworkAnimation() {
  const points = [
    { x: 30, y: 30, delay: 0 },
    { x: 70, y: 25, delay: 0.2 },
    { x: 50, y: 50, delay: 0.4 },
    { x: 25, y: 70, delay: 0.6 },
    { x: 75, y: 65, delay: 0.8 },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto">
      {/* Central Globe */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          rotate: 360
        }}
        transition={{
          scale: { duration: 0.8 },
          opacity: { duration: 0.8 },
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        <div className="p-6 rounded-full bg-gradient-to-br from-[#216E5A]/20 to-[#F29F05]/20 border-2 border-[#216E5A]/30">
          <Globe size={40} className="text-[#216E5A]" />
        </div>
      </motion.div>

      {/* Network Points */}
      {points.map((point, index) => (
        <div key={index}>
          {/* Location Pin */}
          <motion.div
            className="absolute"
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: point.delay,
              type: "spring",
              stiffness: 200
            }}
          >
            <motion.div
              className="relative"
              animate={{
                y: [0, -5, 0]
              }}
              transition={{
                duration: 2,
                delay: point.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <MapPin size={24} className="text-[#F29F05]" fill="#F29F05" />
              
              {/* Pulse Ring */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-[#F29F05]"
                animate={{
                  scale: [1, 2, 2],
                  opacity: [0.8, 0.2, 0]
                }}
                transition={{
                  duration: 2,
                  delay: point.delay,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
              />
            </motion.div>
          </motion.div>

          {/* Connection Line to Center */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
            <motion.line
              x1={point.x}
              y1={point.y}
              x2="50"
              y2="50"
              stroke="#216E5A"
              strokeWidth="1"
              strokeDasharray="2,2"
              strokeOpacity="0.4"
              initial={{ pathLength: 0 }}
              animate={{ 
                pathLength: 1,
                strokeDashoffset: [0, -4]
              }}
              transition={{
                pathLength: { duration: 1, delay: point.delay + 0.3 },
                strokeDashoffset: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
            />
          </svg>
        </div>
      ))}

      {/* Data Packets */}
      {points.map((point, index) => (
        <motion.div
          key={`packet-${index}`}
          className="absolute w-2 h-2 rounded-full bg-[#1B9E77]"
          style={{
            left: `${point.x}%`,
            top: `${point.y}%`,
          }}
          animate={{
            left: ['50%', `${point.x}%`, '50%'],
            top: ['50%', `${point.y}%`, '50%'],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: point.delay + 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Signal Waves */}
      <motion.div
        className="absolute top-2 right-4"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Radio size={20} className="text-[#1B9E77]" />
      </motion.div>

      {/* Ambient Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#216E5A]/10 blur-3xl"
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

      {/* Orbiting Satellites */}
      {[0, 120, 240].map((angle, i) => (
        <motion.div
          key={`orbit-${i}`}
          className="absolute top-1/2 left-1/2"
          style={{
            width: 4,
            height: 4,
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 10,
            delay: i * 0.5,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div 
            className="absolute w-2 h-2 rounded-full bg-[#7A5C3E]"
            style={{
              left: 80 * Math.cos(angle * Math.PI / 180),
              top: 80 * Math.sin(angle * Math.PI / 180),
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
