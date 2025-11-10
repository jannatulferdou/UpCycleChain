import { motion } from 'motion/react';
import { TrendingUp, BarChart3, PieChart } from 'lucide-react';

export function ChartAnimation() {
  const bars = [
    { height: 40, delay: 0, color: '#216E5A' },
    { height: 70, delay: 0.2, color: '#F29F05' },
    { height: 55, delay: 0.4, color: '#7A5C3E' },
    { height: 85, delay: 0.6, color: '#1B9E77' },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto">
      {/* Animated Bar Chart */}
      <div className="absolute inset-0 flex items-end justify-center gap-4 px-8 pb-12">
        {bars.map((bar, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            {/* Bar */}
            <motion.div
              className="w-full rounded-t-lg"
              style={{ backgroundColor: bar.color }}
              initial={{ height: 0 }}
              animate={{ height: `${bar.height}%` }}
              transition={{
                duration: 1,
                delay: bar.delay,
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 2
              }}
            />
            
            {/* Base */}
            <motion.div
              className="w-full h-1 rounded bg-[#E5E7EB]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: bar.delay }}
            />
          </div>
        ))}
      </div>

      {/* Animated Trend Line */}
      <motion.div
        className="absolute top-8 left-8 right-8"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <svg viewBox="0 0 200 80" className="w-full h-20">
          <motion.path
            d="M 10 60 Q 60 20, 100 40 T 190 20"
            fill="none"
            stroke="#1B9E77"
            strokeWidth="3"
            strokeDasharray="5,5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              opacity: 0.6,
              strokeDashoffset: [0, -10]
            }}
            transition={{ 
              pathLength: { duration: 2, delay: 1 },
              opacity: { duration: 0.5, delay: 1 },
              strokeDashoffset: { 
                duration: 2, 
                repeat: Infinity, 
                ease: "linear" 
              }
            }}
          />
          
          {/* Animated Dots */}
          {[30, 90, 150].map((x, i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={i === 1 ? 40 : i === 0 ? 60 : 20}
              r="4"
              fill="#1B9E77"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ type: "tween", duration: 0.5, ease: "easeOut" }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Floating Icons */}
      <motion.div
        className="absolute top-4 right-4"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <TrendingUp className="text-[#1B9E77]" size={24} />
      </motion.div>

      <motion.div
        className="absolute bottom-4 left-4"
        animate={{
          y: [0, 10, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <BarChart3 className="text-[#216E5A]" size={20} />
      </motion.div>
    </div>
  );
}
