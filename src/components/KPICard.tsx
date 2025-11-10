import { useRef } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { Card } from './ui/card';
import { AnimatedCounter } from './AnimatedCounter';

interface KPICardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  description: string;
}

export function KPICard({ label, value, change, trend, description }: KPICardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2 }
      }}
    >
      <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[#6B7280]">{label}</p>
            <motion.p 
              className="mt-2"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <AnimatedCounter value={value} />
            </motion.p>
          </div>
          <motion.div 
            className={`rounded-lg p-2 ${trend === 'up' ? 'bg-[#1B9E77]/10' : 'bg-[#F29F05]/10'}`}
            whileHover={{ 
              rotate: trend === 'up' ? -20 : 20,
              scale: 1.2
            }}
            transition={{ duration: 0.3 }}
          >
            {trend === 'up' ? (
              <motion.div
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <TrendingUp className="text-[#1B9E77]" size={20} />
              </motion.div>
            ) : (
              <motion.div
                animate={{ y: [2, -2, 2] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <TrendingDown className="text-[#F29F05]" size={20} />
              </motion.div>
            )}
          </motion.div>
        </div>
        <motion.div 
          className="mt-4 flex items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.span 
            className={`${trend === 'up' ? 'text-[#1B9E77]' : 'text-[#F29F05]'}`}
            whileHover={{ scale: 1.1 }}
          >
            <AnimatedCounter value={change} />
          </motion.span>
          <span className="text-[#6B7280]">{description}</span>
        </motion.div>
      </Card>
    </motion.div>
  );
}
