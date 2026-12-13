import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BurstPetal {
  id: number;
  startX: string;
  startY: string;
  endX: string;
  endY: string;
  size: number;
  duration: number;
  delay: number;
  rotateStart: number;
  rotateEnd: number;
  tone: string;
  opacity: number;
}

const PETAL_TONES = ['#F6C1CC', '#D97A8C', '#F2B5C2', '#E58FA0'];

interface AmbientPetalsProps {
  showCoverBurst?: boolean;
}

export const AmbientPetals: React.FC<AmbientPetalsProps> = ({ showCoverBurst = false }) => {
  const prefersReducedMotion = useReducedMotion();

  // Multi-directional rose petals thrown on initial load of the cover screen
  const burstPetals = useMemo<BurstPetal[]>(() => {
    const directions = [
      // From top
      (i: number) => ({
        startX: `${8 + ((i * 19) % 84)}vw`,
        startY: '-3vh',
        endX: `${(i % 2 === 0 ? 1 : -1) * (40 + (i % 4) * 25)}px`,
        endY: '112vh',
      }),
      // From left
      (i: number) => ({
        startX: '-3vw',
        startY: `${8 + ((i * 17) % 76)}vh`,
        endX: '112vw',
        endY: `${18 + ((i * 11) % 36)}vh`,
      }),
      // From right
      (i: number) => ({
        startX: '103vw',
        startY: `${8 + ((i * 15) % 76)}vh`,
        endX: '-112vw',
        endY: `${18 + ((i * 13) % 36)}vh`,
      }),
      // From bottom diagonals
      (i: number) => ({
        startX: `${12 + ((i * 23) % 76)}vw`,
        startY: '103vh',
        endX: `${(i % 2 === 0 ? 1 : -1) * (50 + (i % 3) * 30)}px`,
        endY: '-112vh',
      }),
    ];

    return Array.from({ length: 32 }, (_, i) => {
      const dir = directions[i % directions.length](i);
      return {
        id: i,
        ...dir,
        size: 14 + (i % 4) * 3,
        duration: 3.4 + (i % 5) * 0.55,
        delay: (i % 6) * 0.08,
        rotateStart: (i * 47) % 360,
        rotateEnd: ((i * 47) % 360) + (i % 2 === 0 ? 220 : -220),
        tone: PETAL_TONES[i % PETAL_TONES.length],
        opacity: 0.85 + (i % 2) * 0.1,
      };
    });
  }, []);

  // Gentle ongoing ambient petals
  const ambientPetals = useMemo(() => {
    return Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: `${8 + ((i * 10.5) % 84)}%`,
      size: 11 + (i % 3) * 3,
      duration: 14 + (i % 4) * 2.5,
      delay: 2.2 + ((i * 1.6) % 8),
      driftX: (i % 2 === 0 ? 1 : -1) * (22 + (i % 3) * 12),
      rotateStart: (i * 38) % 360,
      rotateEnd: ((i * 38) % 360) + (i % 2 === 0 ? 140 : -140),
      opacity: 0.34 + (i % 3) * 0.1,
      tone: PETAL_TONES[i % PETAL_TONES.length],
    }));
  }, []);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {/* Initial multi-directional rose petal shower on Cover */}
      {showCoverBurst &&
        burstPetals.map((p) => (
          <motion.div
            key={`burst-${p.id}`}
            initial={{
              x: 0,
              y: 0,
              rotate: p.rotateStart,
              opacity: 0,
              scale: 0.85,
            }}
            animate={{
              x: p.endX,
              y: p.endY,
              rotate: p.rotateEnd,
              opacity: [0, p.opacity, p.opacity, 0],
              scale: [0.85, 1.05, 0.95],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: 'absolute',
              left: p.startX,
              top: p.startY,
              willChange: 'transform, opacity',
            }}
          >
            <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" fill="none">
              <path
                d="M10 1C15 5.5 18 11.5 15.5 18C13.5 22.8 7 24 4.5 18.5C1.8 12.6 5 5.5 10 1Z"
                fill={p.tone}
              />
            </svg>
          </motion.div>
        ))}

      {/* Subtle continuous ambient drift */}
      {ambientPetals.map((p) => (
        <motion.div
          key={`ambient-${p.id}`}
          initial={{ y: '-8vh', x: 0, rotate: p.rotateStart, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, p.driftX, p.driftX * 0.4, p.driftX * 1.1],
            rotate: p.rotateEnd,
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            top: 0,
            willChange: 'transform, opacity',
          }}
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" fill="none">
            <path
              d="M10 1C15 5.5 18 11.5 15.5 18C13.5 22.8 7 24 4.5 18.5C1.8 12.6 5 5.5 10 1Z"
              fill={p.tone}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
