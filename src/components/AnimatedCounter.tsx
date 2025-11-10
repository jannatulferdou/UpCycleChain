import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface AnimatedCounterProps {
  value?: string;
  end?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
}

export function AnimatedCounter({ 
  value, 
  end, 
  prefix = '', 
  suffix = '', 
  duration = 2,
  decimals 
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Extract number from value string if value prop is provided
  const extractNumber = (str: string): number => {
    const match = str?.match?.(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  };
  
  // Determine target number, prefix, and suffix
  let targetNumber: number;
  let displayPrefix: string;
  let displaySuffix: string;
  
  if (value !== undefined) {
    // Legacy mode: using value prop
    targetNumber = extractNumber(value);
    displayPrefix = value?.match?.(/^[^\d.]*/)?.[0] || '';
    displaySuffix = value?.match?.(/[^\d.]*$/)?.[0] || '';
  } else {
    // New mode: using end, prefix, suffix props
    targetNumber = end ?? 0;
    displayPrefix = prefix;
    displaySuffix = suffix;
  }
  
  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = targetNumber * easeOutQuart;
      
      setCount(currentCount);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, targetNumber, duration]);
  
  // Determine how many decimal places to show
  let displayValue: string;
  if (decimals !== undefined) {
    displayValue = count.toFixed(decimals);
  } else if (targetNumber % 1 === 0) {
    displayValue = Math.round(count).toString();
  } else {
    displayValue = count.toFixed(1);
  }
  
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
      transition={{ duration: 0.5 }}
    >
      {displayPrefix}{displayValue}{displaySuffix}
    </motion.span>
  );
}
