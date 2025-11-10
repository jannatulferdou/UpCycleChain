import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Eye, Heart, ShoppingCart } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  title: string;
  price: number;
  priceUsd: number;
  fabric: string;
  color: string;
  image: string;
  verified: boolean;
  sellThrough: number;
  onViewDetails: () => void;
}

export function ProductCard({
  title,
  price,
  priceUsd,
  fabric,
  color,
  image,
  verified,
  sellThrough,
  onViewDetails
}: ProductCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <Card className="group overflow-hidden rounded-2xl border-none bg-white dark:bg-card shadow-sm relative">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
        >
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-[#FAFAF9]">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <ImageWithFallback
                src={image}
                alt={title}
                className="h-full w-full object-cover"
              />
            </motion.div>
            
            {/* Verified Badge */}
            {verified && (
              <motion.div 
                className="absolute right-3 top-3"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Badge className="bg-[#1B9E77] hover:bg-[#1B9E77]">
                  Verified
                </Badge>
              </motion.div>
            )}

            {/* Quick Action Buttons - Show on Hover */}
            <motion.div
              className="absolute bottom-3 right-3 flex gap-2"
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: 20 }}
            >
              <motion.button
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg"
                whileHover={{ scale: 1.1, backgroundColor: '#216E5A' }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart 
                  size={18} 
                  className={isLiked ? 'fill-red-500 text-red-500' : 'text-[#6B7280] dark:text-[#9CA3AF]'}
                />
              </motion.button>
              
              <motion.button
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-sm shadow-lg"
                whileHover={{ scale: 1.1, backgroundColor: '#216E5A' }}
                whileTap={{ scale: 0.9 }}
                onClick={onViewDetails}
              >
                <Eye size={18} className="text-[#6B7280] dark:text-[#9CA3AF]" />
              </motion.button>
            </motion.div>

            {/* Overlay on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="p-4">
            <motion.h3 
              className="line-clamp-1"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {title}
            </motion.h3>
            
            <motion.div 
              className="mt-2 flex items-baseline gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <motion.span 
                className="text-[#216E5A]"
                whileHover={{ scale: 1.05 }}
              >
                ৳{price}
              </motion.span>
              <span className="text-[#6B7280]">${priceUsd}</span>
            </motion.div>
            
            <motion.div 
              className="mt-3 flex items-center gap-2 text-[#6B7280]"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <span>{fabric}</span>
              <span>•</span>
              <span>{color}</span>
            </motion.div>
            
            {/* Sell-through Progress Bar */}
            <motion.div 
              className="mt-3"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#6B7280]">
                  {sellThrough}% sell-through
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#FAFAF9] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#216E5A] to-[#1B9E77] rounded-full"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${sellThrough}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={onViewDetails}
                variant="outline"
                className="mt-4 w-full border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View Details
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ShoppingCart size={16} />
                  </motion.div>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#216E5A] to-[#1B9E77]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative corner accent */}
        <motion.div
          className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#216E5A]/10 to-transparent rounded-br-full"
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
      </Card>
    </motion.div>
  );
}
