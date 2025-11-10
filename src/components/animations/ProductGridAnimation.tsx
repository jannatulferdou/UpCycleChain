import { motion } from 'motion/react';
import { ShoppingBag, Package, Tag } from 'lucide-react';

export function ProductGridAnimation() {
  const products = [
    { icon: ShoppingBag, color: '#216E5A', delay: 0 },
    { icon: Package, color: '#F29F05', delay: 0.2 },
    { icon: Tag, color: '#7A5C3E', delay: 0.4 },
  ];

  return (
    <div className="relative h-64 w-64 mx-auto">
      {/* Animated Grid Background */}
      <motion.div
        className="absolute inset-0 grid grid-cols-3 gap-2 opacity-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1 }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={i}
            className="rounded-lg border-2 border-[#216E5A]/30"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.5,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 3
            }}
          />
        ))}
      </motion.div>

      {/* Animated Product Icons */}
      <div className="absolute inset-0 flex items-center justify-center">
        {products.map((product, index) => {
          const Icon = product.icon;
          const angle = (index * 120) * (Math.PI / 180);
          const radius = 60;
          
          return (
            <motion.div
              key={index}
              className="absolute"
              initial={{ 
                x: 0,
                y: 0,
                opacity: 0,
                scale: 0
              }}
              animate={{ 
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
                opacity: 1,
                scale: 1
              }}
              transition={{
                duration: 1,
                delay: product.delay,
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 2
              }}
            >
              <motion.div
                className="p-4 rounded-xl bg-white dark:bg-card shadow-lg"
                style={{ borderColor: product.color, borderWidth: 2 }}
                whileHover={{ scale: 1.1 }}
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  rotate: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
              >
                <Icon size={24} style={{ color: product.color }} />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Center Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#F29F05]/20 blur-xl"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
