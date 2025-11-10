import { motion } from 'motion/react';

export function JhutFloatingAnimation() {
  // Generate random jhut pieces
  const jhutPieces = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 20 + Math.random() * 40,
    color: ['#216E5A', '#F29F05', '#7A5C3E', '#2A8B6F', '#B8956A'][
      Math.floor(Math.random() * 5)
    ],
    duration: 15 + Math.random() * 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {jhutPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.x}%`,
            top: `${piece.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Fabric Scrap Shape */}
          <svg
            width={piece.size}
            height={piece.size}
            viewBox="0 0 40 40"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Irregular fabric piece */}
            <motion.path
              d="M 5 15 Q 8 8 15 5 Q 22 3 28 7 Q 35 10 38 18 Q 40 25 35 32 Q 30 38 22 38 Q 15 39 10 35 Q 3 30 5 22 Q 4 18 5 15 Z"
              fill={piece.color}
              opacity="0.4"
              animate={{
                d: [
                  'M 5 15 Q 8 8 15 5 Q 22 3 28 7 Q 35 10 38 18 Q 40 25 35 32 Q 30 38 22 38 Q 15 39 10 35 Q 3 30 5 22 Q 4 18 5 15 Z',
                  'M 8 12 Q 10 6 18 4 Q 25 2 30 8 Q 37 12 39 20 Q 38 28 33 34 Q 26 39 18 37 Q 12 36 8 30 Q 2 25 4 18 Q 6 14 8 12 Z',
                  'M 5 15 Q 8 8 15 5 Q 22 3 28 7 Q 35 10 38 18 Q 40 25 35 32 Q 30 38 22 38 Q 15 39 10 35 Q 3 30 5 22 Q 4 18 5 15 Z',
                ],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            
            {/* Thread lines on fabric */}
            {[...Array(3)].map((_, i) => (
              <motion.line
                key={i}
                x1={10 + i * 8}
                y1={5}
                x2={10 + i * 8}
                y2={35}
                stroke={piece.color}
                strokeWidth="0.5"
                opacity="0.6"
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.3,
                  repeat: Infinity,
                }}
              />
            ))}

            {/* Frayed edges */}
            {[...Array(8)].map((_, i) => {
              const angle = (i * 360) / 8;
              const x = 20 + 18 * Math.cos((angle * Math.PI) / 180);
              const y = 20 + 18 * Math.sin((angle * Math.PI) / 180);
              return (
                <motion.line
                  key={`fray-${i}`}
                  x1={20}
                  y1={20}
                  x2={x}
                  y2={y}
                  stroke={piece.color}
                  strokeWidth="1"
                  opacity="0.3"
                  animate={{
                    x2: x + Math.random() * 4 - 2,
                    y2: y + Math.random() * 4 - 2,
                  }}
                  transition={{
                    duration: 1 + Math.random(),
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                />
              );
            })}
          </svg>
        </motion.div>
      ))}

      {/* Thread Spools Floating */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`spool-${i}`}
          className="absolute"
          style={{
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 2) * 60}%`,
          }}
          animate={{
            y: [0, -50, 0],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 12 + i * 2,
            delay: i * 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width="30" height="30" viewBox="0 0 30 30">
            {/* Spool */}
            <rect
              x="10"
              y="5"
              width="10"
              height="20"
              rx="1"
              fill={['#F29F05', '#216E5A', '#7A5C3E'][i % 3]}
              opacity="0.5"
            />
            <ellipse
              cx="15"
              cy="5"
              rx="6"
              ry="2"
              fill={['#FFB84D', '#2A8B6F', '#9B7653'][i % 3]}
              opacity="0.6"
            />
            <ellipse
              cx="15"
              cy="25"
              rx="6"
              ry="2"
              fill={['#D68900', '#1B5545', '#5A4530'][i % 3]}
              opacity="0.6"
            />
            
            {/* Thread wrapping */}
            {[...Array(4)].map((_, j) => (
              <ellipse
                key={j}
                cx="15"
                cy={8 + j * 4}
                rx="5"
                ry="1"
                fill={['#FFB84D', '#34A080', '#B8956A'][i % 3]}
                opacity="0.4"
              />
            ))}
          </svg>
        </motion.div>
      ))}

      {/* Buttons Floating */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`button-${i}`}
          className="absolute"
          style={{
            left: `${5 + i * 12}%`,
            top: `${10 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, (i % 2 ? 1 : -1) * 20, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10 + i,
            delay: i * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle
              cx="10"
              cy="10"
              r="8"
              fill="none"
              stroke={['#216E5A', '#F29F05', '#7A5C3E'][i % 3]}
              strokeWidth="2"
              opacity="0.5"
            />
            <circle
              cx="10"
              cy="10"
              r="3"
              fill={['#216E5A', '#F29F05', '#7A5C3E'][i % 3]}
              opacity="0.4"
            />
            {/* Button holes */}
            <circle cx="7" cy="7" r="1" fill="#FFF" opacity="0.6" />
            <circle cx="13" cy="7" r="1" fill="#FFF" opacity="0.6" />
            <circle cx="7" cy="13" r="1" fill="#FFF" opacity="0.6" />
            <circle cx="13" cy="13" r="1" fill="#FFF" opacity="0.6" />
          </svg>
        </motion.div>
      ))}

      {/* Scissors Animation */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`scissors-${i}`}
          className="absolute"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 20}%`,
          }}
          animate={{
            y: [0, -40, 0],
            rotate: [0, 45, 0, -45, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 15 + i * 3,
            delay: i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40">
            {/* Scissors */}
            <motion.g
              animate={{
                rotate: [0, 20, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              style={{ transformOrigin: '20px 20px' }}
            >
              {/* Handles */}
              <circle
                cx="12"
                cy="12"
                r="5"
                fill="none"
                stroke="#7A5C3E"
                strokeWidth="1.5"
                opacity="0.5"
              />
              <circle
                cx="12"
                cy="28"
                r="5"
                fill="none"
                stroke="#7A5C3E"
                strokeWidth="1.5"
                opacity="0.5"
              />
              
              {/* Blades */}
              <path
                d="M 12 12 L 28 20"
                stroke="#9CA3AF"
                strokeWidth="2"
                opacity="0.6"
              />
              <path
                d="M 12 28 L 28 20"
                stroke="#9CA3AF"
                strokeWidth="2"
                opacity="0.6"
              />
              
              {/* Pivot */}
              <circle cx="20" cy="20" r="2" fill="#7A5C3E" opacity="0.6" />
            </motion.g>
          </svg>
        </motion.div>
      ))}

      {/* Needle and Thread */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`needle-${i}`}
          className="absolute"
          style={{
            left: `${15 + i * 25}%`,
            top: `${15 + i * 15}%`,
          }}
          animate={{
            y: [0, -60, 0],
            rotate: [0, 90, 180, 270, 360],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 18 + i * 2,
            delay: i * 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width="50" height="50" viewBox="0 0 50 50">
            {/* Needle */}
            <line
              x1="10"
              y1="25"
              x2="35"
              y2="25"
              stroke="#9CA3AF"
              strokeWidth="1.5"
              opacity="0.5"
            />
            {/* Eye of needle */}
            <circle
              cx="10"
              cy="25"
              r="3"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="1"
              opacity="0.5"
            />
            {/* Thread */}
            <motion.path
              d="M 10 25 Q 5 30 8 35 Q 12 40 18 38"
              stroke="#F29F05"
              strokeWidth="1.5"
              fill="none"
              opacity="0.4"
              animate={{
                d: [
                  'M 10 25 Q 5 30 8 35 Q 12 40 18 38',
                  'M 10 25 Q 8 28 10 33 Q 14 38 20 36',
                  'M 10 25 Q 5 30 8 35 Q 12 40 18 38',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
