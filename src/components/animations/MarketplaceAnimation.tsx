import { motion } from 'motion/react';

export function MarketplaceAnimation() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Marketplace Scene with Artisan Products */}

      {/* Market Stalls Background */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left Stall */}
        <path
          d="M 50 150 L 200 150 L 210 165 L 210 320 L 40 320 L 40 165 Z"
          fill="#F29F05"
          opacity="0.1"
        />
        <rect x="45" y="165" width="160" height="4" fill="#F29F05" opacity="0.3" />
        
        {/* Center Stall */}
        <path
          d="M 230 120 L 370 120 L 380 140 L 380 320 L 220 320 L 220 140 Z"
          fill="#216E5A"
          opacity="0.1"
        />
        <rect x="225" y="140" width="150" height="5" fill="#216E5A" opacity="0.3" />
        
        {/* Right Stall */}
        <path
          d="M 400 150 L 550 150 L 560 165 L 560 320 L 390 320 L 390 165 Z"
          fill="#7A5C3E"
          opacity="0.1"
        />
        <rect x="395" y="165" width="160" height="4" fill="#7A5C3E" opacity="0.3" />
      </motion.g>

      {/* Products Display - Left Stall (Bags & Accessories) */}
      <motion.g
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Hanging bags */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{ rotate: [0, 3, -3, 0] }}
            transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
            style={{ transformOrigin: `${80 + i * 40}px 180px` }}
          >
            {/* Hanger */}
            <line
              x1={80 + i * 40}
              y1={170}
              x2={80 + i * 40}
              y2={185}
              stroke="#7A5C3E"
              strokeWidth="2"
            />
            {/* Bag */}
            <rect
              x={70 + i * 40}
              y={185}
              width={20}
              height={25}
              rx="3"
              fill={['#216E5A', '#F29F05', '#E74C3C'][i]}
              opacity="0.8"
            />
            <rect
              x={73 + i * 40}
              y={188}
              width={14}
              height={3}
              fill={['#1B5545', '#D68900', '#C0392B'][i]}
            />
            {/* Handle */}
            <path
              d={`M ${75 + i * 40} 185 Q ${80 + i * 40} 180 ${85 + i * 40} 185`}
              stroke={['#1B5545', '#D68900', '#C0392B'][i]}
              strokeWidth="2"
              fill="none"
            />
            
            {/* QR Code Tag */}
            <motion.g
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <rect
                x={85 + i * 40}
                y={200}
                width="8"
                height="8"
                fill="#FFF"
                stroke="#216E5A"
                strokeWidth="0.5"
              />
              {[...Array(2)].map((__, row) =>
                [...Array(2)].map((___, col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={86 + i * 40 + col * 3}
                    y={201 + row * 3}
                    width="2"
                    height="2"
                    fill="#216E5A"
                  />
                ))
              )}
            </motion.g>
          </motion.g>
        ))}

        {/* Price tags */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 1 + i * 0.2, type: 'spring' }}
          >
            <rect
              x={68 + i * 40}
              y={225}
              width="24"
              height="12"
              rx="2"
              fill="#FFF"
              stroke="#F29F05"
              strokeWidth="1"
            />
            <text
              x={80 + i * 40}
              y={233}
              fontSize="8"
              fill="#F29F05"
              textAnchor="middle"
              fontWeight="bold"
            >
              ৳{250 + i * 100}
            </text>
          </motion.g>
        ))}

        <text x="125" y="260" fontSize="12" fill="#F29F05" textAnchor="middle" fontWeight="bold">
          🎒 Bags & Accessories
        </text>
      </motion.g>

      {/* Products Display - Center Stall (Clothing) */}
      <motion.g
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {/* Clothing rack */}
        <line x1="240" y1="155" x2="360" y2="155" stroke="#7A5C3E" strokeWidth="3" />
        
        {/* Hanging clothes */}
        {[...Array(4)].map((_, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.5, delay: i * 0.4, repeat: Infinity }}
          >
            {/* Hanger */}
            <path
              d={`M ${255 + i * 30} 155 L ${255 + i * 30} 165`}
              stroke="#7A5C3E"
              strokeWidth="2"
            />
            {/* Dress/Shirt */}
            <motion.path
              d={`M ${245 + i * 30} 165 L ${245 + i * 30} 170 Q ${245 + i * 30} 220 ${250 + i * 30} 225 L ${260 + i * 30} 225 Q ${265 + i * 30} 220 ${265 + i * 30} 170 L ${265 + i * 30} 165 Z`}
              fill={['#216E5A', '#F29F05', '#E74C3C', '#2ECC71'][i]}
              opacity="0.8"
              whileHover={{ scale: 1.05 }}
            />
            
            {/* Pattern decoration */}
            {[...Array(3)].map((__, j) => (
              <circle
                key={j}
                cx={255 + i * 30}
                cy={180 + j * 15}
                r="2"
                fill="#FFF"
                opacity="0.5"
              />
            ))}

            {/* Sleeves */}
            <path
              d={`M ${245 + i * 30} 170 L ${238 + i * 30} 185`}
              stroke={['#1B5545', '#D68900', '#C0392B', '#27AE60'][i]}
              strokeWidth="4"
            />
            <path
              d={`M ${265 + i * 30} 170 L ${272 + i * 30} 185`}
              stroke={['#1B5545', '#D68900', '#C0392B', '#27AE60'][i]}
              strokeWidth="4"
            />
          </motion.g>
        ))}

        {/* Size tags */}
        {['S', 'M', 'L', 'XL'].map((size, i) => (
          <motion.rect
            key={i}
            x={248 + i * 30}
            y={235}
            width="14"
            height="10"
            rx="2"
            fill="#216E5A"
            opacity="0.7"
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
          />
        ))}
        {['S', 'M', 'L', 'XL'].map((size, i) => (
          <text
            key={i}
            x={255 + i * 30}
            y={242}
            fontSize="7"
            fill="#FFF"
            textAnchor="middle"
          >
            {size}
          </text>
        ))}

        <text x="300" y="265" fontSize="12" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          👕 Upcycled Fashion
        </text>
      </motion.g>

      {/* Products Display - Right Stall (Home Decor) */}
      <motion.g
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        {/* Shelf */}
        <rect x="410" y="180" width="130" height="3" fill="#7A5C3E" />
        <rect x="410" y="220" width="130" height="3" fill="#7A5C3E" />
        
        {/* Products on top shelf */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
          >
            {/* Cushion/Pillow */}
            <rect
              x={420 + i * 35}
              y={165}
              width="25"
              height="15"
              rx="3"
              fill={['#7A5C3E', '#F29F05', '#216E5A'][i]}
              opacity="0.8"
            />
            {/* Pattern */}
            <circle
              cx={432 + i * 35}
              cy={172}
              r="3"
              fill="#FFF"
              opacity="0.4"
            />
            <circle
              cx={425 + i * 35}
              cy={172}
              r="2"
              fill="#FFF"
              opacity="0.4"
            />
            <circle
              cx={439 + i * 35}
              cy={172}
              r="2"
              fill="#FFF"
              opacity="0.4"
            />
          </motion.g>
        ))}

        {/* Products on bottom shelf */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
            style={{ transformOrigin: `${432 + i * 35}px 210px` }}
          >
            {/* Wall hanging/Mat */}
            <rect
              x={420 + i * 35}
              y={200}
              width="25"
              height="20"
              rx="2"
              fill={['#E74C3C', '#2ECC71', '#F29F05'][i]}
              opacity="0.7"
            />
            {/* Weave pattern */}
            {[...Array(4)].map((__, j) => (
              <line
                key={j}
                x1={420 + i * 35}
                y1={205 + j * 4}
                x2={445 + i * 35}
                y2={205 + j * 4}
                stroke="#FFF"
                strokeWidth="0.5"
                opacity="0.3"
              />
            ))}
          </motion.g>
        ))}

        <text x="475" y="255" fontSize="12" fill="#7A5C3E" textAnchor="middle" fontWeight="bold">
          🏠 Home Decor
        </text>
      </motion.g>

      {/* Buyers/Customers */}
      <motion.g
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        {/* Customer 1 - Looking at bags */}
        <motion.g
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="100" cy="290" r="12" fill="#E8B396" />
          <path d="M 90 285 Q 100 278 110 285" fill="#1B1B1B" />
          {/* Eyes looking at product */}
          <circle cx="96" cy="288" r="2" fill="#1B1B1B" />
          <circle cx="104" cy="288" r="2" fill="#1B1B1B" />
          {/* Body */}
          <rect x="90" y="302" width="20" height="28" rx="4" fill="#2ECC71" />
          {/* Shopping bag */}
          <rect x="75" y="310" width="12" height="15" rx="2" fill="#F29F05" opacity="0.6" />
          
          {/* Heart icon (likes product) */}
          <motion.text
            x="85"
            y="280"
            fontSize="12"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💚
          </motion.text>
        </motion.g>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.7 }}
      >
        {/* Customer 2 - Trying clothes */}
        <motion.g
          animate={{ x: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="320" cy="285" r="12" fill="#E8B396" />
          <rect x="312" y="280" width="16" height="10" fill="#7A5C3E" />
          {/* Glasses */}
          <rect x="314" y="283" width="5" height="4" rx="1" fill="none" stroke="#1B1B1B" strokeWidth="1" />
          <rect x="321" y="283" width="5" height="4" rx="1" fill="none" stroke="#1B1B1B" strokeWidth="1" />
          {/* Body */}
          <rect x="310" y="297" width="20" height="28" rx="4" fill="#E74C3C" />
          
          {/* Holding clothing */}
          <motion.rect
            x="335"
            y="300"
            width="15"
            height="20"
            rx="2"
            fill="#F29F05"
            opacity="0.7"
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ transformOrigin: '342px 310px' }}
          />
        </motion.g>
      </motion.g>

      {/* Artisan at Stall */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
      >
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {/* Head with bun */}
          <circle cx="475" cy="285" r="13" fill="#E8B396" />
          <ellipse cx="475" cy="277" rx="13" ry="10" fill="#1B1B1B" />
          <circle cx="482" cy="274" r="6" fill="#1B1B1B" />
          {/* Smiling */}
          <path d="M 470 288 Q 475 292 480 288" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          {/* Eyes */}
          <circle cx="471" cy="283" r="2" fill="#1B1B1B" />
          <circle cx="479" cy="283" r="2" fill="#1B1B1B" />
          {/* Body - traditional dress */}
          <path
            d="M 462 298 L 462 320 Q 462 325 467 325 L 483 325 Q 488 325 488 320 L 488 298 Z"
            fill="#216E5A"
          />
          <circle cx="475" cy="305" r="3" fill="#F29F05" />
          <circle cx="475" cy="313" r="3" fill="#F29F05" />
          
          {/* Welcoming arms */}
          <motion.path
            d="M 462 303 Q 445 308 440 315"
            stroke="#E8B396"
            strokeWidth="5"
            fill="none"
            animate={{ d: ['M 462 303 Q 445 308 440 315', 'M 462 303 Q 445 305 440 310', 'M 462 303 Q 445 308 440 315'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.path
            d="M 488 303 Q 505 308 510 315"
            stroke="#E8B396"
            strokeWidth="5"
            fill="none"
            animate={{ d: ['M 488 303 Q 505 308 510 315', 'M 488 303 Q 505 305 510 310', 'M 488 303 Q 505 308 510 315'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
      </motion.g>

      {/* Transaction Animation */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        {/* Money exchange */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              x: [0, 80],
              y: [0, -10, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: 3 + i * 0.5,
              repeat: Infinity,
            }}
          >
            <circle cx={110} cy={300} r="6" fill="#F29F05" />
            <text x={110} y={303} fontSize="8" textAnchor="middle" fill="#FFF">
              ৳
            </text>
          </motion.g>
        ))}

        {/* Product going to customer */}
        {[...Array(2)].map((_, i) => (
          <motion.rect
            key={i}
            x={160}
            y={295}
            width="15"
            height="12"
            rx="2"
            fill="#216E5A"
            opacity="0.6"
            animate={{
              x: [160, 90],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 2,
              delay: 3.5 + i * 1,
              repeat: Infinity,
            }}
          />
        ))}
      </motion.g>

      {/* Floating review stars */}
      {[...Array(5)].map((_, i) => (
        <motion.text
          key={i}
          x={50 + i * 100}
          y={100 + (i % 2) * 20}
          fontSize="20"
          animate={{
            y: [100 + (i % 2) * 20, 80 + (i % 2) * 20, 100 + (i % 2) * 20],
            opacity: [0.3, 0.8, 0.3],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            delay: i * 0.4,
            repeat: Infinity,
          }}
        >
          ⭐
        </motion.text>
      ))}

      {/* Bottom Banner */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 3 }}
      >
        <rect x="150" y="350" width="300" height="40" rx="8" fill="#216E5A" opacity="0.1" />
        <text x="300" y="370" fontSize="14" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Support Artisans • Buy Sustainable
        </text>
        <text x="300" y="385" fontSize="10" fill="#6B7280" textAnchor="middle">
          কারিগরদের সমর্থন করুন • টেকসই পণ্য কিনুন
        </text>
      </motion.g>
    </svg>
  );
}
