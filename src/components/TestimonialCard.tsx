import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export function TestimonialCard({ name, role, text, avatar }: TestimonialCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        rotateX: 0 
      } : { 
        opacity: 0, 
        y: 50, 
        rotateX: -15 
      }}
      transition={{ 
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      whileHover={{ 
        y: -10,
        rotateY: 2,
        transition: { duration: 0.3 }
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm relative overflow-hidden group">
        {/* Animated gradient on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#216E5A]/5 to-[#F29F05]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        
        <motion.p 
          className="text-[#6B7280] relative z-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          "{text}"
        </motion.p>
        
        <motion.div 
          className="mt-6 flex items-center gap-3 relative z-10"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div
            whileHover={{ 
              scale: 1.1,
              rotate: 5
            }}
            transition={{ duration: 0.3 }}
          >
            <ImageWithFallback
              src={avatar}
              alt={name}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-[#216E5A]/20"
            />
          </motion.div>
          <div>
            <p>{name}</p>
            <p className="text-[#6B7280]">{role}</p>
          </div>
        </motion.div>
        
        {/* Decorative quote mark */}
        <motion.div
          className="absolute -top-4 -right-4 text-[120px] text-[#216E5A]/5 leading-none pointer-events-none"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          "
        </motion.div>
      </Card>
    </motion.div>
  );
}
