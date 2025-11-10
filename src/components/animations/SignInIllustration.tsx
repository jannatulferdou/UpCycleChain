import { motion } from 'motion/react';

export function SignInIllustration() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle */}
      <motion.circle
        cx="250"
        cy="250"
        r="200"
        fill="#216E5A"
        opacity="0.05"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Jhut Collection Scene (Bottom Left) */}
      <motion.g
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Jhut Pile */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ellipse cx="120" cy="380" rx="50" ry="20" fill="#7A5C3E" opacity="0.6" />
          <ellipse cx="120" cy="370" rx="45" ry="18" fill="#9B7653" opacity="0.7" />
          <ellipse cx="120" cy="360" rx="40" ry="15" fill="#B8956A" opacity="0.8" />
          
          {/* Fabric pieces in pile */}
          {[...Array(8)].map((_, i) => (
            <motion.rect
              key={i}
              x={100 + (i % 3) * 15}
              y={355 + Math.floor(i / 3) * 8}
              width={12}
              height={6}
              rx="1"
              fill={['#216E5A', '#F29F05', '#7A5C3E'][i % 3]}
              opacity="0.7"
              animate={{
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
              }}
              style={{ transformOrigin: `${106 + (i % 3) * 15}px ${358 + Math.floor(i / 3) * 8}px` }}
            />
          ))}
        </motion.g>

        {/* Collector Character */}
        <motion.g
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {/* Body */}
          <ellipse cx="120" cy="330" rx="18" ry="25" fill="#216E5A" />
          {/* Head */}
          <circle cx="120" cy="305" r="12" fill="#E8B396" />
          {/* Hair */}
          <path d="M 108 305 Q 120 295 132 305" fill="#1B1B1B" />
          {/* Smile */}
          <path d="M 115 308 Q 120 311 125 308" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          {/* Eyes */}
          <circle cx="115" cy="303" r="1.5" fill="#1B1B1B" />
          <circle cx="125" cy="303" r="1.5" fill="#1B1B1B" />
          {/* Arms collecting */}
          <motion.path
            d="M 105 320 Q 90 330 95 340"
            stroke="#E8B396"
            strokeWidth="5"
            fill="none"
            animate={{ d: ['M 105 320 Q 90 330 95 340', 'M 105 320 Q 85 335 90 345', 'M 105 320 Q 90 330 95 340'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.path
            d="M 135 320 Q 150 330 145 340"
            stroke="#E8B396"
            strokeWidth="5"
            fill="none"
            animate={{ d: ['M 135 320 Q 150 330 145 340', 'M 135 320 Q 155 335 150 345', 'M 135 320 Q 150 330 145 340'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>

        {/* Label */}
        <text x="120" y="400" fontSize="12" fill="#7A5C3E" textAnchor="middle" opacity="0.8">
          Collect Jhut
        </text>
      </motion.g>

      {/* QR Code Scanning (Center) */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {/* Smartphone */}
        <rect x="220" y="330" width="60" height="100" rx="8" fill="#1B1B1B" />
        <rect x="225" y="335" width="50" height="85" rx="4" fill="#FFF" />
        
        {/* QR Code on screen */}
        <motion.g
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {[...Array(5)].map((_, row) =>
            [...Array(5)].map((__, col) => (
              <rect
                key={`${row}-${col}`}
                x={230 + col * 8}
                y={340 + row * 8}
                width="6"
                height="6"
                fill="#216E5A"
                opacity={Math.random() > 0.3 ? 0.8 : 0}
              />
            ))
          )}
        </motion.g>

        {/* Scan lines */}
        <motion.line
          x1="225"
          y1="350"
          x2="275"
          y2="350"
          stroke="#F29F05"
          strokeWidth="2"
          opacity="0.6"
          animate={{ y1: [340, 380, 340], y2: [340, 380, 340] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Hand holding phone */}
        <ellipse cx="250" cy="435" rx="25" ry="12" fill="#E8B396" />
        <rect x="235" y="420" width="30" height="15" rx="3" fill="#E8B396" />

        {/* Floating QR Icon */}
        <motion.g
          animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <rect x="230" y="300" width="40" height="40" rx="4" fill="#216E5A" opacity="0.2" />
          <text x="250" y="325" fontSize="24" textAnchor="middle" fill="#216E5A">
            QR
          </text>
        </motion.g>

        <text x="250" y="455" fontSize="12" fill="#7A5C3E" textAnchor="middle" opacity="0.8">
          Scan & Track
        </text>
      </motion.g>

      {/* AI Design Recommendation (Top Center) */}
      <motion.g
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        {/* AI Brain */}
        <motion.circle
          cx="250"
          cy="150"
          r="35"
          fill="#F29F05"
          opacity="0.2"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Neural Network Lines */}
        {[...Array(6)].map((_, i) => {
          const angle = (i * 60 * Math.PI) / 180;
          const x = 250 + 25 * Math.cos(angle);
          const y = 150 + 25 * Math.sin(angle);
          return (
            <motion.g key={i}>
              <motion.line
                x1="250"
                y1="150"
                x2={x}
                y2={y}
                stroke="#F29F05"
                strokeWidth="2"
                opacity="0.4"
                animate={{ opacity: [0.2, 0.6, 0.2] }}
                transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              />
              <motion.circle
                cx={x}
                cy={y}
                r="4"
                fill="#F29F05"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              />
            </motion.g>
          );
        })}

        {/* AI Icon */}
        <text x="250" y="158" fontSize="28" textAnchor="middle" fill="#F29F05">
          🤖
        </text>

        {/* Design suggestions floating */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              y: [0, -15, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 1,
              repeat: Infinity,
            }}
          >
            <rect
              x={200 + i * 50}
              y="100"
              width="30"
              height="30"
              rx="4"
              fill={['#216E5A', '#F29F05', '#7A5C3E'][i]}
              opacity="0.3"
            />
            <text x={215 + i * 50} y="120" fontSize="16" textAnchor="middle">
              {['👕', '👗', '🎒'][i]}
            </text>
          </motion.g>
        ))}

        <text x="250" y="200" fontSize="12" fill="#F29F05" textAnchor="middle" opacity="0.8">
          AI Design Ideas
        </text>
      </motion.g>

      {/* Artisan Creating (Right) */}
      <motion.g
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {/* Workbench */}
        <rect x="340" y="340" width="100" height="8" rx="2" fill="#7A5C3E" />
        
        {/* Artisan */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Body */}
          <ellipse cx="390" cy="320" rx="20" ry="28" fill="#216E5A" />
          {/* Pattern on dress */}
          <circle cx="390" cy="310" r="3" fill="#F29F05" />
          <circle cx="390" cy="320" r="3" fill="#F29F05" />
          <circle cx="390" cy="330" r="3" fill="#F29F05" />
          
          {/* Head */}
          <circle cx="390" cy="285" r="14" fill="#E8B396" />
          {/* Hair with bun */}
          <circle cx="390" cy="275" r="10" fill="#1B1B1B" />
          <circle cx="395" cy="270" r="6" fill="#1B1B1B" />
          
          {/* Face */}
          <circle cx="385" cy="283" r="2" fill="#1B1B1B" />
          <circle cx="395" cy="283" r="2" fill="#1B1B1B" />
          <path d="M 385 290 Q 390 293 395 290" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Arms working */}
          <motion.path
            d="M 370 305 Q 350 310 345 315"
            stroke="#E8B396"
            strokeWidth="6"
            fill="none"
            animate={{ d: ['M 370 305 Q 350 310 345 315', 'M 370 305 Q 350 315 345 320', 'M 370 305 Q 350 310 345 315'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.path
            d="M 410 305 Q 430 310 435 315"
            stroke="#E8B396"
            strokeWidth="6"
            fill="none"
            animate={{ d: ['M 410 305 Q 430 310 435 315', 'M 410 305 Q 430 315 435 320', 'M 410 305 Q 430 310 435 315'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.g>

        {/* Product being made */}
        <motion.g
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '390px 355px' }}
        >
          <path
            d="M 370 350 Q 390 345 410 350 L 410 360 Q 390 365 370 360 Z"
            fill="#F29F05"
            opacity="0.7"
          />
          <path
            d="M 375 352 L 405 352 L 405 358 L 375 358 Z"
            fill="#216E5A"
            opacity="0.5"
          />
        </motion.g>

        {/* Sparkles around product */}
        {[...Array(4)].map((_, i) => (
          <motion.circle
            key={i}
            cx={370 + i * 15}
            cy={340 - (i % 2) * 10}
            r="2"
            fill="#F29F05"
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          />
        ))}

        <text x="390" y="385" fontSize="12" fill="#216E5A" textAnchor="middle" opacity="0.8">
          Create Value
        </text>
      </motion.g>

      {/* Mobile Money Payout (Bottom Right) */}
      <motion.g
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {/* Mobile phone */}
        <rect x="350" y="400" width="50" height="80" rx="6" fill="#E74C3C" />
        <rect x="355" y="405" width="40" height="65" rx="3" fill="#FFF" />
        
        {/* bKash/Nagad Logo representation */}
        <text x="375" y="435" fontSize="18" textAnchor="middle" fill="#E74C3C">
          ৳
        </text>
        <text x="375" y="450" fontSize="9" textAnchor="middle" fill="#E74C3C">
          bKash
        </text>

        {/* Money coins flowing in */}
        {[...Array(5)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              y: [-50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.4,
              repeat: Infinity,
            }}
          >
            <circle cx={360 + i * 10} cy="380" r="6" fill="#F29F05" />
            <text x={360 + i * 10} y="383" fontSize="8" textAnchor="middle" fill="#FFF">
              ৳
            </text>
          </motion.g>
        ))}

        <text x="375" y="495" fontSize="12" fill="#E74C3C" textAnchor="middle" opacity="0.8">
          Instant Payout
        </text>
      </motion.g>

      {/* Connecting Flow Lines */}
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
      >
        {/* Collector to QR */}
        <motion.path
          d="M 140 350 Q 180 340 220 360"
          stroke="#216E5A"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 5"
          opacity="0.3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* QR to AI */}
        <motion.path
          d="M 250 330 Q 250 280 250 200"
          stroke="#F29F05"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 5"
          opacity="0.3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* AI to Artisan */}
        <motion.path
          d="M 280 170 Q 330 240 370 300"
          stroke="#216E5A"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 5"
          opacity="0.3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Artisan to Payment */}
        <motion.path
          d="M 390 360 Q 390 380 380 400"
          stroke="#E74C3C"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 5"
          opacity="0.3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
      </motion.g>

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.circle
          key={`particle-${i}`}
          cx={50 + (i * 30) % 400}
          cy={50 + (i * 50) % 400}
          r={2 + Math.random() * 3}
          fill={['#216E5A', '#F29F05', '#7A5C3E'][i % 3]}
          opacity="0.2"
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            delay: i * 0.3,
            repeat: Infinity,
          }}
        />
      ))}
    </svg>
  );
}
