import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  hover?: boolean;
}

export function AnimatedCard({ 
  children, 
  delay = 0, 
  className = '', 
  hover = true 
}: AnimatedCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      whileHover={hover ? { 
        y: -8, 
        transition: { duration: 0.3 } 
      } : {}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
