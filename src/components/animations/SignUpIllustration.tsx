import { motion } from 'motion/react';

export function SignUpIllustration() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Central Circular Economy Symbol */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '250px 250px' }}
      >
        <circle
          cx="250"
          cy="250"
          r="140"
          fill="none"
          stroke="#216E5A"
          strokeWidth="3"
          strokeDasharray="10 5"
          opacity="0.2"
        />
        
        {/* Recycling arrows */}
        {[0, 120, 240].map((angle, i) => (
          <motion.g
            key={i}
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, delay: i * 1, repeat: Infinity }}
          >
            <path
              d={`M ${250 + 140 * Math.cos((angle * Math.PI) / 180)} ${
                250 + 140 * Math.sin((angle * Math.PI) / 180)
              } 
              Q ${250 + 120 * Math.cos(((angle + 40) * Math.PI) / 180)} ${
                250 + 120 * Math.sin(((angle + 40) * Math.PI) / 180)
              }
              ${250 + 140 * Math.cos(((angle + 60) * Math.PI) / 180)} ${
                250 + 140 * Math.sin(((angle + 60) * Math.PI) / 180)
              }`}
              stroke="#F29F05"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            {/* Arrow head */}
            <polygon
              points={`${250 + 140 * Math.cos(((angle + 60) * Math.PI) / 180)},${
                250 + 140 * Math.sin(((angle + 60) * Math.PI) / 180)
              } ${250 + 130 * Math.cos(((angle + 50) * Math.PI) / 180)},${
                250 + 130 * Math.sin(((angle + 50) * Math.PI) / 180)
              } ${250 + 130 * Math.cos(((angle + 70) * Math.PI) / 180)},${
                250 + 130 * Math.sin(((angle + 70) * Math.PI) / 180)
              }`}
              fill="#F29F05"
            />
          </motion.g>
        ))}
      </motion.g>

      {/* Center UpCycleChain Logo */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 0.5, type: 'spring' }}
      >
        <circle cx="250" cy="250" r="50" fill="#216E5A" />
        <text
          x="250"
          y="245"
          fontSize="24"
          fontWeight="bold"
          fill="#FFF"
          textAnchor="middle"
        >
          UC
        </text>
        <text
          x="250"
          y="265"
          fontSize="10"
          fill="#F29F05"
          textAnchor="middle"
        >
          CHAIN
        </text>
      </motion.g>

      {/* Stakeholder 1: Jhut Collector (Top Left) */}
      <motion.g
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Platform */}
        <ellipse cx="120" cy="140" rx="45" ry="12" fill="#7A5C3E" opacity="0.3" />
        
        {/* Character */}
        <motion.g
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Body */}
          <rect x="105" y="100" width="30" height="35" rx="5" fill="#7A5C3E" />
          <rect x="108" y="103" width="24" height="8" rx="2" fill="#9B7653" />
          
          {/* Head */}
          <circle cx="120" cy="85" r="12" fill="#E8B396" />
          {/* Cap */}
          <ellipse cx="120" cy="78" rx="14" ry="6" fill="#1B1B1B" />
          <rect x="112" y="78" width="16" height="4" fill="#1B1B1B" />
          
          {/* Face */}
          <circle cx="115" cy="83" r="1.5" fill="#1B1B1B" />
          <circle cx="125" cy="83" r="1.5" fill="#1B1B1B" />
          <path d="M 115 88 Q 120 91 125 88" stroke="#1B1B1B" strokeWidth="1" fill="none" />
          
          {/* Arms */}
          <rect x="95" y="105" width="10" height="18" rx="3" fill="#E8B396" />
          <rect x="135" y="105" width="10" height="18" rx="3" fill="#E8B396" />
          
          {/* Legs */}
          <rect x="108" y="135" width="10" height="20" rx="2" fill="#5A4530" />
          <rect x="122" y="135" width="10" height="20" rx="2" fill="#5A4530" />
          
          {/* Collecting bag */}
          <motion.path
            d="M 90 115 Q 85 125 90 135 L 100 135 L 100 115 Z"
            fill="#216E5A"
            opacity="0.6"
            animate={{ y: [0, 2, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.g>

        {/* Jhut pieces floating to bag */}
        {[...Array(3)].map((_, i) => (
          <motion.rect
            key={i}
            x={70 + i * 15}
            y={90}
            width={8}
            height={5}
            rx="1"
            fill={['#F29F05', '#216E5A', '#7A5C3E'][i]}
            animate={{
              y: [70, 120],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.7,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Label */}
        <text x="120" y="165" fontSize="11" fill="#7A5C3E" textAnchor="middle" fontWeight="bold">
          Collector
        </text>
        <text x="120" y="177" fontSize="8" fill="#6B7280" textAnchor="middle">
          সংগ্রাহক
        </text>
      </motion.g>

      {/* Stakeholder 2: Artisan (Top Right) */}
      <motion.g
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {/* Platform */}
        <ellipse cx="380" cy="140" rx="45" ry="12" fill="#F29F05" opacity="0.2" />
        
        {/* Character */}
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          {/* Body - Traditional dress */}
          <path
            d="M 365 100 L 365 130 Q 365 140 370 140 L 390 140 Q 395 140 395 130 L 395 100 Z"
            fill="#216E5A"
          />
          {/* Pattern */}
          {[...Array(3)].map((_, i) => (
            <circle key={i} cx="380" cy={105 + i * 12} r="2.5" fill="#F29F05" />
          ))}
          
          {/* Head */}
          <circle cx="380" cy="85" r="13" fill="#E8B396" />
          {/* Hair with bun */}
          <ellipse cx="380" cy="75" rx="13" ry="10" fill="#1B1B1B" />
          <circle cx="387" cy="72" r="6" fill="#1B1B1B" />
          
          {/* Face */}
          <circle cx="375" cy="83" r="1.5" fill="#1B1B1B" />
          <circle cx="385" cy="83" r="1.5" fill="#1B1B1B" />
          <path d="M 375 89 Q 380 92 385 89" stroke="#1B1B1B" strokeWidth="1.2" fill="none" />
          
          {/* Arms working */}
          <motion.g
            animate={{ rotate: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: '365px 110px' }}
          >
            <rect x="350" y="105" width="8" height="20" rx="3" fill="#E8B396" />
          </motion.g>
          <motion.g
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: '395px 110px' }}
          >
            <rect x="395" y="105" width="8" height="20" rx="3" fill="#E8B396" />
          </motion.g>
          
          {/* Product in hands */}
          <motion.g
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ transformOrigin: '380px 128px' }}
          >
            <rect x="368" y="123" width="24" height="10" rx="2" fill="#F29F05" opacity="0.8" />
            <rect x="370" y="125" width="20" height="3" fill="#216E5A" opacity="0.6" />
          </motion.g>
        </motion.g>

        {/* Sparkles around creation */}
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={i}
            cx={360 + (i % 3) * 15}
            cy={110 + Math.floor(i / 3) * 20}
            r="2"
            fill="#F29F05"
            animate={{
              scale: [0, 1.2, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}

        <text x="380" y="165" fontSize="11" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Artisan
        </text>
        <text x="380" y="177" fontSize="8" fill="#6B7280" textAnchor="middle">
          কারিগর
        </text>
      </motion.g>

      {/* Stakeholder 3: Buyer (Bottom Left) */}
      <motion.g
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        {/* Platform */}
        <ellipse cx="120" cy="390" rx="45" ry="12" fill="#2ECC71" opacity="0.2" />
        
        {/* Character */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          {/* Body - Modern outfit */}
          <rect x="105" y="350" width="30" height="35" rx="6" fill="#2ECC71" />
          
          {/* Head */}
          <circle cx="120" cy="335" r="12" fill="#E8B396" />
          {/* Hair */}
          <path
            d="M 108 330 Q 120 320 132 330 L 132 340 L 108 340 Z"
            fill="#1B1B1B"
          />
          
          {/* Glasses */}
          <rect x="112" y="332" width="7" height="6" rx="2" fill="none" stroke="#1B1B1B" strokeWidth="1" />
          <rect x="121" y="332" width="7" height="6" rx="2" fill="none" stroke="#1B1B1B" strokeWidth="1" />
          <line x1="119" y1="335" x2="121" y2="335" stroke="#1B1B1B" strokeWidth="1" />
          
          {/* Smile */}
          <path d="M 115 341 Q 120 344 125 341" stroke="#1B1B1B" strokeWidth="1" fill="none" />
          
          {/* Shopping bag */}
          <motion.g
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <rect x="138" y="360" width="20" height="25" rx="2" fill="#F29F05" opacity="0.7" />
            <path d="M 143 360 Q 148 355 153 360" stroke="#F29F05" strokeWidth="2" fill="none" />
          </motion.g>
        </motion.g>

        {/* Heart icons (sustainable choice) */}
        {[...Array(3)].map((_, i) => (
          <motion.text
            key={i}
            x={105 + i * 15}
            y={320}
            fontSize="12"
            fill="#2ECC71"
            animate={{
              y: [320, 305, 320],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.6,
              repeat: Infinity,
            }}
          >
            💚
          </motion.text>
        ))}

        <text x="120" y="415" fontSize="11" fill="#2ECC71" textAnchor="middle" fontWeight="bold">
          Buyer
        </text>
        <text x="120" y="427" fontSize="8" fill="#6B7280" textAnchor="middle">
          ক্রেতা
        </text>
      </motion.g>

      {/* Stakeholder 4: Enterprise (Bottom Right) */}
      <motion.g
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        {/* Platform */}
        <ellipse cx="380" cy="390" rx="45" ry="12" fill="#E74C3C" opacity="0.2" />
        
        {/* Building */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <rect x="360" y="340" width="40" height="45" fill="#7A5C3E" />
          <rect x="362" y="342" width="36" height="3" fill="#5A4530" />
          
          {/* Windows */}
          {[...Array(3)].map((_, row) =>
            [...Array(2)].map((__, col) => (
              <motion.rect
                key={`${row}-${col}`}
                x={366 + col * 12}
                y={350 + row * 12}
                width="8"
                height="8"
                fill="#F29F05"
                opacity="0.6"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{
                  duration: 2,
                  delay: (row * 2 + col) * 0.3,
                  repeat: Infinity,
                }}
              />
            ))
          )}
          
          {/* Door */}
          <rect x="372" y="373" width="12" height="12" fill="#5A4530" />
          
          {/* Logo on building */}
          <circle cx="380" cy="345" r="5" fill="#216E5A" />
        </motion.g>

        {/* Delivery trucks */}
        <motion.g
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <rect x="348" y="388" width="15" height="8" rx="1" fill="#E74C3C" />
          <circle cx="352" cy="397" r="2" fill="#1B1B1B" />
          <circle cx="360" cy="397" r="2" fill="#1B1B1B" />
        </motion.g>

        {/* Money/value symbols */}
        {[...Array(4)].map((_, i) => (
          <motion.circle
            key={i}
            cx={365 + i * 10}
            cy={325}
            r="4"
            fill="#F29F05"
            animate={{
              y: [0, -15, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 2.5,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          />
        ))}

        <text x="380" y="415" fontSize="11" fill="#E74C3C" textAnchor="middle" fontWeight="bold">
          Enterprise
        </text>
        <text x="380" y="427" fontSize="8" fill="#6B7280" textAnchor="middle">
          প্রতিষ্ঠান
        </text>
      </motion.g>

      {/* Technology Elements */}
      {/* Blockchain/QR Connection Lines */}
      <motion.g
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.3 }}
        transition={{ duration: 2, delay: 1.5 }}
      >
        {/* Collector to Center */}
        <motion.path
          d="M 145 120 Q 200 180 200 250"
          stroke="#216E5A"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Artisan to Center */}
        <motion.path
          d="M 355 120 Q 300 180 300 250"
          stroke="#F29F05"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Buyer to Center */}
        <motion.path
          d="M 145 370 Q 200 320 200 250"
          stroke="#2ECC71"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Enterprise to Center */}
        <motion.path
          d="M 355 370 Q 300 320 300 250"
          stroke="#E74C3C"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </motion.g>

      {/* Data nodes flowing */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 360) / 8;
        const startRadius = 60;
        const endRadius = 150;
        
        return (
          <motion.circle
            key={`datanode-${i}`}
            cx={250}
            cy={250}
            r="4"
            fill={['#216E5A', '#F29F05', '#2ECC71', '#E74C3C'][i % 4]}
            animate={{
              cx: [
                250 + startRadius * Math.cos((angle * Math.PI) / 180),
                250 + endRadius * Math.cos((angle * Math.PI) / 180),
                250 + startRadius * Math.cos((angle * Math.PI) / 180),
              ],
              cy: [
                250 + startRadius * Math.sin((angle * Math.PI) / 180),
                250 + endRadius * Math.sin((angle * Math.PI) / 180),
                250 + startRadius * Math.sin((angle * Math.PI) / 180),
              ],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          />
        );
      })}

      {/* Floating icons representing features */}
      {/* QR Code */}
      <motion.g
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ transformOrigin: '50px 50px' }}
      >
        <rect x="35" y="35" width="30" height="30" rx="3" fill="#216E5A" opacity="0.2" />
        {[...Array(3)].map((_, row) =>
          [...Array(3)].map((__, col) => (
            <rect
              key={`${row}-${col}`}
              x={40 + col * 8}
              y={40 + row * 8}
              width="5"
              height="5"
              fill="#216E5A"
              opacity={Math.random() > 0.3 ? 0.6 : 0}
            />
          ))
        )}
      </motion.g>

      {/* AI Brain */}
      <motion.g
        animate={{
          y: [0, -8, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 3.5, repeat: Infinity }}
        style={{ transformOrigin: '450px 50px' }}
      >
        <circle cx="450" cy="50" r="15" fill="#F29F05" opacity="0.2" />
        <text x="450" y="57" fontSize="20" textAnchor="middle">
          🤖
        </text>
      </motion.g>

      {/* Mobile Money */}
      <motion.g
        animate={{
          y: [0, -7, 0],
        }}
        transition={{ duration: 2.8, repeat: Infinity }}
        style={{ transformOrigin: '450px 450px' }}
      >
        <rect x="435" y="435" width="30" height="30" rx="3" fill="#E74C3C" opacity="0.2" />
        <text x="450" y="457" fontSize="20" textAnchor="middle">
          ৳
        </text>
      </motion.g>

      {/* Impact/Sustainability */}
      <motion.g
        animate={{
          y: [0, -9, 0],
          rotate: [0, -5, 0],
        }}
        transition={{ duration: 3.2, repeat: Infinity }}
        style={{ transformOrigin: '50px 450px' }}
      >
        <circle cx="50" cy="450" r="15" fill="#2ECC71" opacity="0.2" />
        <text x="50" y="457" fontSize="20" textAnchor="middle">
          🌱
        </text>
      </motion.g>
    </svg>
  );
}
