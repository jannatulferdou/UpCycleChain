import { motion } from 'motion/react';

export function ImpactAnimation() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Environmental Impact Visualization */}

      {/* Earth/Globe */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '250px 250px' }}
      >
        <circle cx="250" cy="250" r="120" fill="#2ECC71" opacity="0.2" />
        <circle cx="250" cy="250" r="100" fill="#34A080" opacity="0.3" />
        
        {/* Continents pattern */}
        <path
          d="M 200 230 Q 220 220 240 230 Q 250 240 240 250 Q 230 260 220 250 Z"
          fill="#216E5A"
          opacity="0.4"
        />
        <path
          d="M 270 200 Q 290 210 300 230 Q 290 240 280 235 Z"
          fill="#216E5A"
          opacity="0.4"
        />
      </motion.g>

      {/* Tree Growing - Left Side */}
      <motion.g
        initial={{ scale: 0, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Trunk */}
        <rect x="80" y="340" width="12" height="40" rx="2" fill="#7A5C3E" />
        
        {/* Roots */}
        <motion.path
          d="M 86 380 Q 70 390 60 400"
          stroke="#7A5C3E"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />
        <motion.path
          d="M 86 380 Q 102 390 112 400"
          stroke="#7A5C3E"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />

        {/* Leaves - Growing */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 45 * Math.PI) / 180;
          const distance = 20 + (i % 2) * 10;
          return (
            <motion.circle
              key={i}
              cx={86 + distance * Math.cos(angle)}
              cy={340 + distance * Math.sin(angle)}
              r="8"
              fill="#2ECC71"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 1 + i * 0.1,
                type: 'spring',
              }}
            />
          );
        })}

        {/* Central crown */}
        <motion.circle
          cx="86"
          cy="320"
          r="18"
          fill="#2ECC71"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 1.5, type: 'spring' }}
        />
      </motion.g>

      {/* CO2 Reduction Visualization - Top Left */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        {/* CO2 clouds going down */}
        {[...Array(4)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              y: [0, 30],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 0.7,
              repeat: Infinity,
            }}
          >
            <ellipse
              cx={120 + i * 20}
              cy={80}
              rx="15"
              ry="10"
              fill="#E74C3C"
              opacity="0.3"
            />
            <text
              x={120 + i * 20}
              y={85}
              fontSize="8"
              fill="#E74C3C"
              textAnchor="middle"
            >
              CO₂
            </text>
          </motion.g>
        ))}

        {/* Down arrow */}
        <motion.path
          d="M 150 130 L 150 160"
          stroke="#2ECC71"
          strokeWidth="4"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <polygon points="150,160 145,150 155,150" fill="#2ECC71" />
        
        <text x="150" y="180" fontSize="12" fill="#2ECC71" textAnchor="middle" fontWeight="bold">
          -67%
        </text>
      </motion.g>

      {/* Water Conservation - Top Right */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        {/* Water drops */}
        {[...Array(5)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              y: [0, 40],
              opacity: [1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.4,
              repeat: Infinity,
            }}
          >
            <path
              d={`M ${350 + i * 15} 80 Q ${350 + i * 15} 70 ${355 + i * 15} 75 Q ${350 + i * 15} 80 ${350 + i * 15} 90 Q ${350 + i * 15} 80 ${345 + i * 15} 75 Q ${350 + i * 15} 70 ${350 + i * 15} 80`}
              fill="#3498DB"
              opacity="0.5"
            />
          </motion.g>
        ))}

        {/* Saved water container */}
        <rect x="340" y="140" width="60" height="40" rx="4" fill="#3498DB" opacity="0.2" />
        <motion.rect
          x="342"
          y="142"
          width="56"
          height="36"
          rx="3"
          fill="#3498DB"
          opacity="0.4"
          initial={{ height: 0, y: 178 }}
          animate={{ height: 36, y: 142 }}
          transition={{ duration: 2, delay: 1.5 }}
        />
        
        <text x="370" y="200" fontSize="12" fill="#3498DB" textAnchor="middle" fontWeight="bold">
          -79%
        </text>
        <text x="370" y="215" fontSize="9" fill="#6B7280" textAnchor="middle">
          Water Saved
        </text>
      </motion.g>

      {/* Artisan Livelihoods - Bottom Left */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
      >
        {/* Group of artisans */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
          >
            {/* Head */}
            <circle
              cx={100 + i * 30}
              cy={430}
              r="10"
              fill="#E8B396"
            />
            {/* Hair/Head covering */}
            <ellipse
              cx={100 + i * 30}
              cy={425}
              rx="11"
              ry="8"
              fill={i === 1 ? '#1B1B1B' : '#7A5C3E'}
            />
            {/* Body */}
            <rect
              x={92 + i * 30}
              y={440}
              width="16"
              height="20"
              rx="3"
              fill={['#216E5A', '#F29F05', '#7A5C3E'][i]}
            />
            {/* Happy face */}
            <circle cx={96 + i * 30} cy={428} r="1.5" fill="#1B1B1B" />
            <circle cx={104 + i * 30} cy={428} r="1.5" fill="#1B1B1B" />
            <path
              d={`M ${97 + i * 30} 433 Q ${100 + i * 30} 436 ${103 + i * 30} 433`}
              stroke="#1B1B1B"
              strokeWidth="1"
              fill="none"
            />
          </motion.g>
        ))}

        {/* Income icons */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: 2 + i * 0.5,
              repeat: Infinity,
            }}
          >
            <circle cx={100 + i * 30} cy={410} r="6" fill="#F29F05" />
            <text
              x={100 + i * 30}
              y={413}
              fontSize="8"
              textAnchor="middle"
              fill="#FFF"
            >
              ৳
            </text>
          </motion.g>
        ))}

        <text x="115" y="480" fontSize="11" fill="#F29F05" textAnchor="middle" fontWeight="bold">
          50+ Artisans
        </text>
      </motion.g>

      {/* Waste Diverted - Bottom Right */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        {/* Waste bin transformation */}
        <rect x="360" y="410" width="40" height="50" rx="4" fill="#E74C3C" opacity="0.3" />
        
        {/* Waste items going out */}
        {[...Array(6)].map((_, i) => (
          <motion.rect
            key={i}
            x={365 + (i % 2) * 15}
            y={420 + Math.floor(i / 2) * 12}
            width="8"
            height="10"
            rx="1"
            fill="#7A5C3E"
            animate={{
              x: [365 + (i % 2) * 15, 365 + (i % 2) * 15 + 60],
              y: [420 + Math.floor(i / 2) * 12, 420 + Math.floor(i / 2) * 12 - 30],
              opacity: [0.7, 0],
            }}
            transition={{
              duration: 2,
              delay: 2.5 + i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Arrow pointing to products */}
        <motion.path
          d="M 405 435 L 440 435"
          stroke="#2ECC71"
          strokeWidth="3"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <polygon points="440,435 435,430 435,440" fill="#2ECC71" />

        {/* New products */}
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 2.5, type: 'spring' }}
        >
          <text x="460" y="440" fontSize="24">
            👕
          </text>
        </motion.g>

        <text x="400" y="480" fontSize="11" fill="#2ECC71" textAnchor="middle" fontWeight="bold">
          2.5 Tons Diverted
        </text>
      </motion.g>

      {/* Central Impact Circle */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 3, type: 'spring' }}
      >
        <circle cx="250" cy="250" r="60" fill="#216E5A" opacity="0.1" />
        <circle cx="250" cy="250" r="50" fill="#216E5A" opacity="0.15" />
        
        <text x="250" y="240" fontSize="16" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Real Impact
        </text>
        <text x="250" y="260" fontSize="11" fill="#6B7280" textAnchor="middle">
          বাস্তব প্রভাব
        </text>
      </motion.g>

      {/* Connecting lines */}
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 3.5 }}
      >
        {/* From tree to center */}
        <path
          d="M 110 350 Q 180 300 200 260"
          stroke="#2ECC71"
          strokeWidth="2"
          fill="none"
          strokeDasharray="3 3"
          opacity="0.3"
        />
        
        {/* From artisans to center */}
        <path
          d="M 130 420 Q 180 350 210 280"
          stroke="#F29F05"
          strokeWidth="2"
          fill="none"
          strokeDasharray="3 3"
          opacity="0.3"
        />
        
        {/* From waste to center */}
        <path
          d="M 370 430 Q 320 350 290 280"
          stroke="#2ECC71"
          strokeWidth="2"
          fill="none"
          strokeDasharray="3 3"
          opacity="0.3"
        />
      </motion.g>

      {/* Floating sustainability icons */}
      {[
        { icon: '🌍', x: 450, y: 350, delay: 0 },
        { icon: '♻️', x: 50, y: 200, delay: 0.5 },
        { icon: '💧', x: 450, y: 100, delay: 1 },
        { icon: '🌱', x: 50, y: 100, delay: 1.5 },
      ].map((item, i) => (
        <motion.text
          key={i}
          x={item.x}
          y={item.y}
          fontSize="28"
          textAnchor="middle"
          animate={{
            y: [item.y, item.y - 15, item.y],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
          }}
        >
          {item.icon}
        </motion.text>
      ))}

      {/* Ripple effect from center */}
      {[...Array(3)].map((_, i) => (
        <motion.circle
          key={i}
          cx="250"
          cy="250"
          r="50"
          stroke="#216E5A"
          strokeWidth="2"
          fill="none"
          initial={{ r: 50, opacity: 0.5 }}
          animate={{ r: 150, opacity: 0 }}
          transition={{
            duration: 3,
            delay: 4 + i * 1,
            repeat: Infinity,
          }}
        />
      ))}
    </svg>
  );
}
