import { motion } from 'motion/react';

export function TeamAnimation() {
  return (
    <svg
      viewBox="0 0 500 400"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Collaborative Team Working Together */}

      {/* Central Project Board */}
      <motion.g
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Board */}
        <rect x="180" y="120" width="140" height="120" rx="8" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="2" />
        
        {/* Post-it notes */}
        {[
          { x: 190, y: 130, color: '#F29F05', text: 'Design' },
          { x: 240, y: 130, color: '#2ECC71', text: 'Code' },
          { x: 190, y: 170, color: '#E74C3C', text: 'Test' },
          { x: 240, y: 170, color: '#3498DB', text: 'Deploy' },
          { x: 290, y: 130, color: '#216E5A', text: 'QR' },
          { x: 290, y: 170, color: '#9B59B6', text: 'AI' },
        ].map((note, i) => (
          <motion.g
            key={i}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: Math.random() * 10 - 5 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.1, type: 'spring' }}
          >
            <rect
              x={note.x}
              y={note.y}
              width="35"
              height="30"
              rx="2"
              fill={note.color}
              opacity="0.6"
            />
            <text
              x={note.x + 17.5}
              y={note.y + 18}
              fontSize="8"
              fill="#1B1B1B"
              textAnchor="middle"
              fontWeight="bold"
            >
              {note.text}
            </text>
          </motion.g>
        ))}

        {/* Connecting lines */}
        <motion.path
          d="M 207 160 L 257 160"
          stroke="#216E5A"
          strokeWidth="2"
          strokeDasharray="3 2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        />
        <motion.path
          d="M 207 200 L 257 200"
          stroke="#216E5A"
          strokeWidth="2"
          strokeDasharray="3 2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        />
      </motion.g>

      {/* Team Member 1 - Designer (Top Left) */}
      <motion.g
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="80" cy="140" r="20" fill="#E8B396" />
          {/* Hair */}
          <path d="M 60 135 Q 80 120 100 135 L 100 145 L 60 145 Z" fill="#7A5C3E" />
          {/* Eyes */}
          <circle cx="73" cy="138" r="2" fill="#1B1B1B" />
          <circle cx="87" cy="138" r="2" fill="#1B1B1B" />
          {/* Smile */}
          <path d="M 73 146 Q 80 150 87 146" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Body */}
          <rect x="65" y="160" width="30" height="35" rx="5" fill="#F29F05" />
          {/* Arms working on laptop */}
          <rect x="50" y="172" width="15" height="8" rx="3" fill="#E8B396" />
          <rect x="95" y="172" width="15" height="8" rx="3" fill="#E8B396" />
          
          {/* Laptop */}
          <rect x="55" y="195" width="50" height="3" fill="#7A5C3E" />
          <rect x="60" y="180" width="40" height="15" rx="2" fill="#1B1B1B" />
          <rect x="62" y="182" width="36" height="11" fill="#3498DB" opacity="0.6" />
          
          {/* Design icons on screen */}
          <motion.circle
            cx="70"
            cy="188"
            r="2"
            fill="#F29F05"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.rect
            x="75"
            y="186"
            width="4"
            height="4"
            fill="#2ECC71"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
          />
        </motion.g>

        {/* Label */}
        <text x="80" y="220" fontSize="10" fill="#F29F05" textAnchor="middle" fontWeight="bold">
          Designer
        </text>
        
        {/* Idea bulb */}
        <motion.text
          x="50"
          y="130"
          fontSize="20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💡
        </motion.text>
      </motion.g>

      {/* Team Member 2 - Developer (Top Right) */}
      <motion.g
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.3, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="420" cy="140" r="20" fill="#E8B396" />
          {/* Hair */}
          <ellipse cx="420" cy="130" rx="22" ry="15" fill="#1B1B1B" />
          {/* Glasses */}
          <rect x="410" y="136" width="8" height="6" rx="2" fill="none" stroke="#1B1B1B" strokeWidth="1.5" />
          <rect x="422" y="136" width="8" height="6" rx="2" fill="none" stroke="#1B1B1B" strokeWidth="1.5" />
          <line x1="418" y1="139" x2="422" y2="139" stroke="#1B1B1B" strokeWidth="1.5" />
          {/* Smile */}
          <path d="M 413 148 Q 420 152 427 148" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Body */}
          <rect x="405" y="160" width="30" height="35" rx="5" fill="#216E5A" />
          {/* Arms typing */}
          <motion.rect
            x="390"
            y="172"
            width="15"
            height="8"
            rx="3"
            fill="#E8B396"
            animate={{ y: [172, 174, 172] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
          <motion.rect
            x="435"
            y="172"
            width="15"
            height="8"
            rx="3"
            fill="#E8B396"
            animate={{ y: [172, 174, 172] }}
            transition={{ duration: 0.5, delay: 0.25, repeat: Infinity }}
          />
          
          {/* Laptop with code */}
          <rect x="395" y="195" width="50" height="3" fill="#7A5C3E" />
          <rect x="400" y="180" width="40" height="15" rx="2" fill="#1B1B1B" />
          <rect x="402" y="182" width="36" height="11" fill="#0D1117" />
          
          {/* Code lines */}
          {[...Array(4)].map((_, i) => (
            <motion.line
              key={i}
              x1="405"
              y1={184 + i * 2.5}
              x2={425 + Math.random() * 10}
              y2={184 + i * 2.5}
              stroke="#2ECC71"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1 + i * 0.2, repeat: Infinity }}
            />
          ))}
        </motion.g>

        <text x="420" y="220" fontSize="10" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Developer
        </text>
        
        {/* Code brackets */}
        <motion.text
          x="450"
          y="130"
          fontSize="18"
          fill="#2ECC71"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {'</>'}
        </motion.text>
      </motion.g>

      {/* Team Member 3 - Data Analyst (Bottom Left) */}
      <motion.g
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="100" cy="300" r="20" fill="#E8B396" />
          {/* Hair with hijab */}
          <ellipse cx="100" cy="295" rx="22" ry="18" fill="#7A5C3E" />
          <path d="M 78 305 Q 100 315 122 305" fill="#7A5C3E" />
          {/* Eyes */}
          <circle cx="93" cy="298" r="2" fill="#1B1B1B" />
          <circle cx="107" cy="298" r="2" fill="#1B1B1B" />
          {/* Smile */}
          <path d="M 93 306 Q 100 310 107 306" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Body */}
          <rect x="85" y="320" width="30" height="35" rx="5" fill="#E74C3C" />
          
          {/* Holding tablet with charts */}
          <rect x="70" y="335" width="60" height="45" rx="3" fill="#1B1B1B" />
          <rect x="73" y="338" width="54" height="39" rx="2" fill="#F3F4F6" />
          
          {/* Chart on tablet */}
          <motion.g
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={78 + i * 10}
                y={368 - i * 5}
                width="6"
                height={5 + i * 5}
                fill={i % 2 === 0 ? '#216E5A' : '#F29F05'}
                opacity="0.8"
              />
            ))}
            {/* Trend line */}
            <path
              d="M 78 368 L 88 363 L 98 358 L 108 353 L 118 348"
              stroke="#2ECC71"
              strokeWidth="2"
              fill="none"
            />
          </motion.g>
        </motion.g>

        <text x="100" y="390" fontSize="10" fill="#E74C3C" textAnchor="middle" fontWeight="bold">
          Data Analyst
        </text>
      </motion.g>

      {/* Team Member 4 - Project Manager (Bottom Right) */}
      <motion.g
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.7, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="400" cy="300" r="20" fill="#E8B396" />
          {/* Hair */}
          <path d="M 380 295 Q 400 280 420 295 L 420 305 L 380 305 Z" fill="#1B1B1B" />
          {/* Eyes */}
          <circle cx="393" cy="298" r="2" fill="#1B1B1B" />
          <circle cx="407" cy="298" r="2" fill="#1B1B1B" />
          {/* Smile */}
          <path d="M 393 306 Q 400 310 407 306" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Body */}
          <rect x="385" y="320" width="30" height="35" rx="5" fill="#3498DB" />
          
          {/* Holding clipboard with checklist */}
          <rect x="370" y="335" width="30" height="40" rx="2" fill="#7A5C3E" opacity="0.3" />
          <rect x="373" y="338" width="24" height="34" fill="#FFF" />
          
          {/* Checklist items */}
          {[...Array(4)].map((_, i) => (
            <motion.g
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 1.5 + i * 0.3 }}
            >
              <rect x="375" y={342 + i * 8} width="5" height="5" rx="1" fill="#2ECC71" />
              <motion.text
                x="382"
                y={347 + i * 8}
                fontSize="6"
                fill="#1B1B1B"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
              >
                ✓
              </motion.text>
              <line x1="382" y1={344 + i * 8} x2="393" y2={344 + i * 8} stroke="#6B7280" strokeWidth="0.5" />
            </motion.g>
          ))}
        </motion.g>

        <text x="400" y="390" fontSize="10" fill="#3498DB" textAnchor="middle" fontWeight="bold">
          PM
        </text>
      </motion.g>

      {/* Collaboration Lines */}
      <motion.g
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.3 }}
        transition={{ duration: 2, delay: 1.5 }}
      >
        {/* Designer to Board */}
        <path d="M 110 160 L 180 160" stroke="#F29F05" strokeWidth="2" strokeDasharray="3 2" />
        {/* Developer to Board */}
        <path d="M 390 160 L 320 160" stroke="#216E5A" strokeWidth="2" strokeDasharray="3 2" />
        {/* Analyst to Board */}
        <path d="M 120 300 Q 150 250 180 220" stroke="#E74C3C" strokeWidth="2" strokeDasharray="3 2" />
        {/* PM to Board */}
        <path d="M 380 300 Q 350 250 320 220" stroke="#3498DB" strokeWidth="2" strokeDasharray="3 2" />
      </motion.g>

      {/* Data flowing between team members */}
      {[...Array(8)].map((_, i) => {
        const paths = [
          { from: [110, 160], to: [180, 160] },
          { from: [390, 160], to: [320, 160] },
          { from: [120, 290], to: [180, 220] },
          { from: [380, 290], to: [320, 220] },
        ];
        const path = paths[i % 4];
        
        return (
          <motion.circle
            key={i}
            r="3"
            fill={['#F29F05', '#216E5A', '#E74C3C', '#3498DB'][i % 4]}
            animate={{
              cx: [path.from[0], path.to[0]],
              cy: [path.from[1], path.to[1]],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: 2 + i * 0.3,
              repeat: Infinity,
            }}
          />
        );
      })}

      {/* Team Spirit Icons */}
      <motion.text
        x="250"
        y="80"
        fontSize="28"
        textAnchor="middle"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🤝
      </motion.text>

      <motion.text
        x="250"
        y="290"
        fontSize="24"
        textAnchor="middle"
        animate={{
          y: [290, 285, 290],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        💪
      </motion.text>

      {/* Celebration stars */}
      {[...Array(6)].map((_, i) => (
        <motion.text
          key={i}
          x={200 + (i % 3) * 50}
          y={50 + Math.floor(i / 3) * 300}
          fontSize="16"
          animate={{
            scale: [0, 1.2, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3,
            delay: 2.5 + i * 0.4,
            repeat: Infinity,
          }}
        >
          ✨
        </motion.text>
      ))}

      {/* Team Message */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <text x="250" y="35" fontSize="16" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Building Together
        </text>
        <text x="250" y="52" fontSize="11" fill="#6B7280" textAnchor="middle">
          একসাথে গড়ি উজ্জ্বল ভবিষ্যৎ
        </text>
      </motion.g>
    </svg>
  );
}
