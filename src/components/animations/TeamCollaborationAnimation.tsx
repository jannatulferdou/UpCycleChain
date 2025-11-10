import { motion } from 'motion/react';
import { Users, MessageCircle, Heart } from 'lucide-react';

export function TeamCollaborationAnimation() {
  const avatars = [
    { x: 30, y: 40, color: '#216E5A', delay: 0, size: 'large' },
    { x: 70, y: 40, color: '#F29F05', delay: 0.2, size: 'large' },
    { x: 50, y: 70, color: '#7A5C3E', delay: 0.4, size: 'medium' },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto">
      {/* Team Members */}
      {avatars.map((avatar, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${avatar.x}%`,
            top: `${avatar.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.6,
            delay: avatar.delay,
            type: "spring",
            stiffness: 200
          }}
        >
          <motion.div
            className={`rounded-full border-4 flex items-center justify-center ${
              avatar.size === 'large' ? 'w-16 h-16' : 'w-12 h-12'
            }`}
            style={{ 
              backgroundColor: `${avatar.color}20`,
              borderColor: avatar.color 
            }}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              delay: avatar.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Users size={avatar.size === 'large' ? 28 : 20} style={{ color: avatar.color }} />
          </motion.div>
        </motion.div>
      ))}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
        {/* Line 1 to 2 */}
        <motion.line
          x1="30"
          y1="40"
          x2="70"
          y2="40"
          stroke="#216E5A"
          strokeWidth="2"
          strokeDasharray="4,4"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            strokeDashoffset: [0, -8]
          }}
          transition={{
            pathLength: { duration: 1, delay: 0.5 },
            strokeDashoffset: {
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        />

        {/* Line 1 to 3 */}
        <motion.line
          x1="30"
          y1="40"
          x2="50"
          y2="70"
          stroke="#F29F05"
          strokeWidth="2"
          strokeDasharray="4,4"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            strokeDashoffset: [0, -8]
          }}
          transition={{
            pathLength: { duration: 1, delay: 0.7 },
            strokeDashoffset: {
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        />

        {/* Line 2 to 3 */}
        <motion.line
          x1="70"
          y1="40"
          x2="50"
          y2="70"
          stroke="#7A5C3E"
          strokeWidth="2"
          strokeDasharray="4,4"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ 
            pathLength: 1,
            strokeDashoffset: [0, -8]
          }}
          transition={{
            pathLength: { duration: 1, delay: 0.9 },
            strokeDashoffset: {
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        />
      </svg>

      {/* Floating Messages */}
      {[
        { x: 50, y: 25, delay: 1.5, icon: MessageCircle },
        { x: 20, y: 60, delay: 2, icon: Heart },
      ].map((msg, i) => {
        const Icon = msg.icon;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${msg.x}%`,
              top: `${msg.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              y: [0, -20, -40]
            }}
            transition={{
              duration: 3,
              delay: msg.delay,
              repeat: Infinity,
              ease: "easeOut"
            }}
          >
            <div className="p-2 rounded-lg bg-white dark:bg-card shadow-lg">
              <Icon size={16} className="text-[#F29F05]" />
            </div>
          </motion.div>
        );
      })}

      {/* Ambient Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-[#216E5A]/10 blur-2xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
