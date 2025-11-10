import { motion } from 'motion/react';

export function DashboardAnimation() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dashboard Screen with Live Data */}
      
      {/* Computer Monitor */}
      <motion.g
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Monitor Stand */}
        <rect x="175" y="240" width="50" height="15" rx="3" fill="#7A5C3E" />
        <rect x="190" y="230" width="20" height="10" fill="#7A5C3E" />
        
        {/* Monitor Frame */}
        <rect x="80" y="60" width="240" height="170" rx="8" fill="#1B1B1B" />
        <rect x="88" y="68" width="224" height="150" rx="4" fill="#F3F4F6" />
        
        {/* Screen Content */}
        {/* Header Bar */}
        <rect x="88" y="68" width="224" height="25" rx="4" fill="#216E5A" />
        <text x="200" y="84" fontSize="10" fill="#FFF" textAnchor="middle" fontWeight="bold">
          UpCycleChain Dashboard
        </text>
        
        {/* KPI Cards */}
        {[
          { x: 95, y: 100, color: '#216E5A', label: 'Sales', icon: '৳' },
          { x: 152, y: 100, color: '#F29F05', label: 'Products', icon: '📦' },
          { x: 209, y: 100, color: '#2ECC71', label: 'Artisans', icon: '👤' },
          { x: 266, y: 100, color: '#E74C3C', label: 'Waste', icon: '♻️' },
        ].map((card, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
          >
            <rect
              x={card.x}
              y={card.y}
              width="48"
              height="35"
              rx="4"
              fill={card.color}
              opacity="0.15"
            />
            <text x={card.x + 24} y={card.y + 18} fontSize="14" textAnchor="middle">
              {card.icon}
            </text>
            <text
              x={card.x + 24}
              y={card.y + 30}
              fontSize="6"
              fill="#6B7280"
              textAnchor="middle"
            >
              {card.label}
            </text>
            
            {/* Animated counter */}
            <motion.text
              x={card.x + 24}
              y={card.y + 13}
              fontSize="8"
              fill={card.color}
              textAnchor="middle"
              fontWeight="bold"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            >
              {['12.5k', '347', '52', '2.8T'][i]}
            </motion.text>
          </motion.g>
        ))}
        
        {/* Chart Area */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <rect x="95" y="145" width="110" height="60" rx="4" fill="#FFF" stroke="#E5E7EB" strokeWidth="1" />
          
          {/* Bar Chart */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const height = 15 + Math.random() * 30;
            return (
              <motion.rect
                key={i}
                x={102 + i * 16}
                y={205 - height}
                width="10"
                height={0}
                rx="2"
                fill="#216E5A"
                opacity="0.7"
                animate={{ height }}
                transition={{ duration: 0.8, delay: 1 + i * 0.1 }}
              />
            );
          })}
          
          {/* Chart Title */}
          <text x="150" y="157" fontSize="7" fill="#6B7280" textAnchor="middle">
            Weekly Sales
          </text>
        </motion.g>
        
        {/* Activity Feed */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <rect x="210" y="145" width="98" height="60" rx="4" fill="#FFF" stroke="#E5E7EB" strokeWidth="1" />
          
          <text x="259" y="157" fontSize="7" fill="#6B7280" textAnchor="middle">
            Recent Activity
          </text>
          
          {/* Activity Items */}
          {[
            { icon: '🛍️', color: '#2ECC71', y: 167 },
            { icon: '📸', color: '#F29F05', y: 179 },
            { icon: '💰', color: '#E74C3C', y: 191 },
          ].map((item, i) => (
            <motion.g
              key={i}
              initial={{ x: 10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + i * 0.2 }}
            >
              <circle cx="218" cy={item.y} r="4" fill={item.color} opacity="0.2" />
              <text x="218" y={item.y + 2.5} fontSize="5" textAnchor="middle">
                {item.icon}
              </text>
              <rect x="226" y={item.y - 3} width="70" height="2" rx="1" fill="#E5E7EB" />
              <motion.rect
                x="226"
                y={item.y - 3}
                width="0"
                height="2"
                rx="1"
                fill={item.color}
                animate={{ width: 40 + Math.random() * 30 }}
                transition={{ duration: 0.8, delay: 1.4 + i * 0.2 }}
              />
            </motion.g>
          ))}
        </motion.g>
      </motion.g>

      {/* Person Using Dashboard - Left */}
      <motion.g
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="50" cy="150" r="16" fill="#E8B396" />
          {/* Hair */}
          <path d="M 34 145 Q 50 130 66 145 L 66 155 L 34 155 Z" fill="#1B1B1B" />
          {/* Eyes looking at screen */}
          <circle cx="45" cy="148" r="2" fill="#1B1B1B" />
          <circle cx="55" cy="148" r="2" fill="#1B1B1B" />
          {/* Smile */}
          <path d="M 45 155 Q 50 158 55 155" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Body */}
          <rect x="36" y="166" width="28" height="35" rx="5" fill="#216E5A" />
          
          {/* Arm pointing at screen */}
          <motion.path
            d="M 64 175 Q 75 165 80 160"
            stroke="#E8B396"
            strokeWidth="6"
            fill="none"
            animate={{ d: ['M 64 175 Q 75 165 80 160', 'M 64 175 Q 75 168 80 165', 'M 64 175 Q 75 165 80 160'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Coffee Cup */}
          <rect x="25" y="190" width="12" height="15" rx="2" fill="#7A5C3E" opacity="0.6" />
          <ellipse cx="31" cy="190" rx="6" ry="3" fill="#5A4530" />
          <motion.path
            d="M 32 185 Q 35 180 38 185"
            stroke="#9CA3AF"
            strokeWidth="1"
            fill="none"
            opacity="0.4"
            animate={{ y: [0, -5, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
      </motion.g>

      {/* Person Using Dashboard - Right */}
      <motion.g
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.g
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          {/* Head */}
          <circle cx="350" cy="150" r="16" fill="#E8B396" />
          {/* Hair with bun */}
          <ellipse cx="350" cy="142" rx="16" ry="12" fill="#7A5C3E" />
          <circle cx="357" cy="138" r="7" fill="#7A5C3E" />
          {/* Eyes */}
          <circle cx="345" cy="148" r="2" fill="#1B1B1B" />
          <circle cx="355" cy="148" r="2" fill="#1B1B1B" />
          {/* Smile */}
          <path d="M 345 155 Q 350 158 355 155" stroke="#1B1B1B" strokeWidth="1.5" fill="none" />
          
          {/* Body */}
          <rect x="336" y="166" width="28" height="35" rx="5" fill="#F29F05" />
          
          {/* Arm with phone */}
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <rect x="365" y="175" width="8" height="20" rx="3" fill="#E8B396" />
            <rect x="373" y="178" width="15" height="25" rx="3" fill="#1B1B1B" />
            <rect x="375" y="180" width="11" height="21" fill="#3498DB" opacity="0.6" />
            
            {/* Notification on phone */}
            <motion.circle
              cx="383"
              cy="182"
              r="2"
              fill="#E74C3C"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.g>
        </motion.g>
      </motion.g>

      {/* Data Flowing Icons */}
      {[...Array(6)].map((_, i) => {
        const paths = [
          { start: { x: 75, y: 160 }, end: { x: 150, y: 120 } },
          { start: { x: 325, y: 180 }, end: { x: 260, y: 150 } },
        ];
        const path = paths[i % 2];
        const icons = ['💰', '📦', '✅'];
        
        return (
          <motion.text
            key={i}
            fontSize="12"
            animate={{
              x: [path.start.x, path.end.x],
              y: [path.start.y, path.end.y],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 0.8,
              repeat: Infinity,
            }}
          >
            {icons[i % 3]}
          </motion.text>
        );
      })}

      {/* Success Indicators */}
      {[...Array(4)].map((_, i) => (
        <motion.circle
          key={i}
          cx={120 + i * 50}
          cy={50}
          r="3"
          fill="#2ECC71"
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 1.5 + i * 0.4,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Bottom Label */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
      >
        <text x="200" y="275" fontSize="12" fill="#216E5A" textAnchor="middle" fontWeight="bold">
          Real-time Insights
        </text>
        <text x="200" y="290" fontSize="9" fill="#6B7280" textAnchor="middle">
          লাইভ ড্যাশবোর্ড
        </text>
      </motion.g>
    </svg>
  );
}
