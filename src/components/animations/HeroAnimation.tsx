import { motion } from 'motion/react';

export function HeroAnimation() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Waste to Value Transformation Flow */}
      
      {/* Stage 1: Textile Factory Waste */}
      <motion.g
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Factory Building */}
        <rect x="20" y="150" width="100" height="120" fill="#7A5C3E" />
        <rect x="25" y="155" width="90" height="5" fill="#5A4530" />
        
        {/* Factory Windows */}
        {[...Array(3)].map((_, row) =>
          [...Array(3)].map((__, col) => (
            <motion.rect
              key={`window-${row}-${col}`}
              x={35 + col * 25}
              y={170 + row * 25}
              width="15"
              height="15"
              fill="#F29F05"
              opacity="0.5"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{
                duration: 2,
                delay: (row * 3 + col) * 0.2,
                repeat: Infinity,
              }}
            />
          ))
        )}

        {/* Chimney with smoke */}
        <rect x="95" y="130" width="15" height="20" fill="#5A4530" />
        {[...Array(3)].map((_, i) => (
          <motion.ellipse
            key={i}
            cx={102 + i * 8}
            cy={120}
            rx={6 + i * 2}
            ry={5 + i * 2}
            fill="#9CA3AF"
            opacity="0.3"
            animate={{
              y: [0, -30],
              opacity: [0.3, 0],
              scale: [1, 1.5],
            }}
            transition={{
              duration: 3,
              delay: i * 1,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Waste pile coming out */}
        <motion.g
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ellipse cx="70" cy="275" rx="30" ry="15" fill="#E74C3C" opacity="0.4" />
          <text x="70" y="295" fontSize="10" fill="#E74C3C" textAnchor="middle">
            Textile Waste
          </text>
        </motion.g>

        {/* Jhut pieces */}
        {[...Array(5)].map((_, i) => (
          <motion.rect
            key={i}
            x={50 + i * 8}
            y={260 + (i % 2) * 5}
            width="6"
            height="8"
            rx="1"
            fill={['#E74C3C', '#F29F05', '#7A5C3E'][i % 3]}
            animate={{
              y: [260 + (i % 2) * 5, 260 + (i % 2) * 5 - 5, 260 + (i % 2) * 5],
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </motion.g>

      {/* Arrow 1: Collection */}
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <motion.path
          d="M 120 230 L 180 230"
          stroke="#216E5A"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -10] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <polygon points="180,230 175,225 175,235" fill="#216E5A" />
      </motion.g>

      {/* Stage 2: QR Scanning & AI */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {/* Collector character */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <circle cx="210" cy="210" r="15" fill="#E8B396" />
          <ellipse cx="210" cy="200" rx="16" ry="12" fill="#1B1B1B" />
          <circle cx="205" cy="208" r="2" fill="#1B1B1B" />
          <circle cx="215" cy="208" r="2" fill="#1B1B1B" />
          <rect x="195" y="225" width="30" height="40" rx="5" fill="#216E5A" />
        </motion.g>

        {/* Smartphone with QR */}
        <rect x="245" y="195" width="40" height="60" rx="5" fill="#1B1B1B" />
        <rect x="249" y="199" width="32" height="50" rx="3" fill="#FFF" />
        
        {/* QR Code Animation */}
        <motion.g
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {[...Array(4)].map((_, row) =>
            [...Array(4)].map((__, col) => (
              <rect
                key={`qr-${row}-${col}`}
                x={253 + col * 6}
                y={203 + row * 6}
                width="4"
                height="4"
                fill="#216E5A"
                opacity={Math.random() > 0.3 ? 0.8 : 0}
              />
            ))
          )}
        </motion.g>

        {/* AI Brain */}
        <motion.g
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ transformOrigin: '265px 160px' }}
        >
          <circle cx="265" cy="160" r="18" fill="#F29F05" opacity="0.3" />
          <text x="265" y="168" fontSize="20" textAnchor="middle">
            🤖
          </text>
        </motion.g>

        {/* Neural connections */}
        {[...Array(4)].map((_, i) => {
          const angle = (i * 90 * Math.PI) / 180;
          return (
            <motion.line
              key={i}
              x1="265"
              y1="160"
              x2={265 + 15 * Math.cos(angle)}
              y2={160 + 15 * Math.sin(angle)}
              stroke="#F29F05"
              strokeWidth="2"
              opacity="0.4"
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
            />
          );
        })}

        <text x="240" y="285" fontSize="10" fill="#216E5A" textAnchor="middle">
          Scan & AI Match
        </text>
      </motion.g>

      {/* Arrow 2: Design */}
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <motion.path
          d="M 300 230 L 360 230"
          stroke="#F29F05"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -10] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <polygon points="360,230 355,225 355,235" fill="#F29F05" />
      </motion.g>

      {/* Stage 3: Artisan Creation */}
      <motion.g
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
      >
        {/* Artisan character */}
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          {/* Body */}
          <path
            d="M 380 210 L 380 250 Q 380 255 385 255 L 405 255 Q 410 255 410 250 L 410 210 Z"
            fill="#216E5A"
          />
          <circle cx="395" cy="215" r="3" fill="#F29F05" />
          <circle cx="395" cy="225" r="3" fill="#F29F05" />
          <circle cx="395" cy="235" r="3" fill="#F29F05" />
          
          {/* Head with bun */}
          <circle cx="395" cy="195" r="14" fill="#E8B396" />
          <ellipse cx="395" cy="185" rx="14" ry="10" fill="#1B1B1B" />
          <circle cx="402" cy="182" r="6" fill="#1B1B1B" />
          
          {/* Face */}
          <circle cx="390" cy="193" r="2" fill="#1B1B1B" />
          <circle cx="400" cy="193" r="2" fill="#1B1B1B" />
          <path d="M 390 199 Q 395 202 400 199" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Working arms */}
          <motion.rect
            x="365"
            y="220"
            width="10"
            height="20"
            rx="3"
            fill="#E8B396"
            animate={{ rotate: [0, -15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: '370px 225px' }}
          />
          <motion.rect
            x="415"
            y="220"
            width="10"
            height="20"
            rx="3"
            fill="#E8B396"
            animate={{ rotate: [0, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: '420px 225px' }}
          />
        </motion.g>

        {/* Sewing machine */}
        <ellipse cx="395" cy="270" rx="25" ry="20" fill="#7A5C3E" opacity="0.6" />
        <motion.line
          x1="395"
          y1="260"
          x2="395"
          y2="270"
          stroke="#9CA3AF"
          strokeWidth="2"
          animate={{ y2: [270, 275, 270] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />

        {/* Product being made */}
        <motion.g
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '395px 282px' }}
        >
          <rect x="380" y="278" width="30" height="8" rx="2" fill="#F29F05" opacity="0.8" />
        </motion.g>

        {/* Sparkles */}
        {[...Array(4)].map((_, i) => (
          <motion.circle
            key={i}
            cx={375 + i * 15}
            cy={260 - (i % 2) * 10}
            r="2"
            fill="#F29F05"
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          />
        ))}

        <text x="395" y="300" fontSize="10" fill="#216E5A" textAnchor="middle">
          Artisan Creates
        </text>
      </motion.g>

      {/* Arrow 3: Market */}
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <motion.path
          d="M 440 230 L 500 230"
          stroke="#2ECC71"
          strokeWidth="3"
          fill="none"
          strokeDasharray="5 3"
          animate={{ strokeDashoffset: [0, -10] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <polygon points="500,230 495,225 495,235" fill="#2ECC71" />
      </motion.g>

      {/* Stage 4: Marketplace & Value */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 3 }}
      >
        {/* Marketplace stall */}
        <path d="M 515 190 L 565 190 L 575 200 L 575 270 L 505 270 L 505 200 Z" fill="#F29F05" opacity="0.2" />
        <rect x="510" y="200" width="60" height="3" fill="#F29F05" />
        
        {/* Products on display */}
        {[...Array(3)].map((_, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
          >
            <rect
              x={520 + i * 18}
              y={215 + i * 5}
              width="12"
              height="15"
              rx="2"
              fill={['#216E5A', '#F29F05', '#7A5C3E'][i]}
              opacity="0.7"
            />
            <text x={526 + i * 18} y={227 + i * 5} fontSize="10" textAnchor="middle">
              {['👕', '👗', '🎒'][i]}
            </text>
          </motion.g>
        ))}

        {/* Happy buyer */}
        <motion.g
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <circle cx="540" cy="248" r="10" fill="#E8B396" />
          <rect x="535" y="238" width="10" height="8" fill="#1B1B1B" />
          <circle cx="536" cy="246" r="1.5" fill="#1B1B1B" />
          <circle cx="544" cy="246" r="1.5" fill="#1B1B1B" />
          <path d="M 536 251 Q 540 254 544 251" stroke="#1B1B1B" strokeWidth="1" fill="none" />
          <rect x="528" y="258" width="24" height="25" rx="4" fill="#2ECC71" />
        </motion.g>

        {/* Money flowing to artisan */}
        {[...Array(5)].map((_, i) => (
          <motion.g
            key={i}
            animate={{
              x: [50, -200],
              y: [0, 20],
              opacity: [0, 1, 0.8, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 0.6,
              repeat: Infinity,
            }}
          >
            <circle cx={490} cy={200} r="5" fill="#F29F05" />
            <text x={490} y={203} fontSize="8" textAnchor="middle" fill="#FFF">
              ৳
            </text>
          </motion.g>
        ))}

        <text x="540" y="295" fontSize="10" fill="#2ECC71" textAnchor="middle">
          Value Created
        </text>
      </motion.g>

      {/* Circular arrow back to factory */}
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, delay: 3.5 }}
      >
        <motion.path
          d="M 560 280 Q 300 350 70 280"
          stroke="#216E5A"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 3"
          opacity="0.3"
          animate={{ strokeDashoffset: [0, -10] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <polygon points="70,280 75,275 78,283" fill="#216E5A" opacity="0.3" />
      </motion.g>

      {/* Central message */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 4 }}
      >
        <rect x="200" y="310" width="200" height="50" rx="8" fill="#216E5A" opacity="0.1" />
        <text x="300" y="330" fontSize="14" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Circular Textile Economy
        </text>
        <text x="300" y="348" fontSize="10" fill="#6B7280" textAnchor="middle">
          From Waste to Dignified Income
        </text>
      </motion.g>

      {/* Floating impact icons */}
      {[
        { icon: '♻️', x: 150, y: 80 },
        { icon: '🌱', x: 450, y: 80 },
        { icon: '💚', x: 300, y: 60 },
      ].map((item, i) => (
        <motion.text
          key={i}
          x={item.x}
          y={item.y}
          fontSize="24"
          textAnchor="middle"
          animate={{
            y: [item.y, item.y - 10, item.y],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            delay: i * 0.5,
            repeat: Infinity,
          }}
        >
          {item.icon}
        </motion.text>
      ))}
    </svg>
  );
}
