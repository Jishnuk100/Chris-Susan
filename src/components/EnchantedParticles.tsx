import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnchantedParticlesProps {
  blessingBurstKey: number;
}

interface FireflySpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  tint: string;
}

export function EnchantedParticles({ blessingBurstKey }: EnchantedParticlesProps) {
  const fireflies = useMemo<FireflySpec[]>(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${((i * 19 + 7) % 94) + 3}%`,
        top: `${((i * 23 + 11) % 88) + 6}%`,
        size: 3 + (i % 4),
        duration: `${7 + (i % 6) * 1.4}s`,
        delay: `${(i % 7) * -1.3}s`,
      })),
    []
  );

  const petals = useMemo<PetalSpec[]>(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${((i * 17 + 5) % 92) + 4}%`,
        size: 9 + (i % 4) * 3,
        duration: `${16 + (i % 5) * 3}s`,
        delay: `${i * -2.2}s`,
        tint: i % 3 === 0 ? '#D8829E' : i % 3 === 1 ? '#D6A448' : '#C26C8B',
      })),
    []
  );

  const burstParticles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const distance = 120 + (i % 5) * 55;
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 80,
          rotate: (i % 2 === 0 ? 1 : -1) * (140 + (i % 4) * 45),
          color: i % 3 === 0 ? '#F5C6CE' : i % 3 === 1 ? '#F4E2A1' : '#DFB55B',
          size: 7 + (i % 4) * 2.5,
        };
      }),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Ambient Golden Stardust Sparkles */}
      {fireflies.map((f) => (
        <span
          key={f.id}
          className="animate-firefly absolute rounded-full bg-[#D49D37]"
          style={
            {
              left: f.left,
              top: f.top,
              width: `${f.size}px`,
              height: `${f.size}px`,
              boxShadow: '0 0 10px 2px rgba(198, 149, 56, 0.45)',
              '--duration': f.duration,
              '--delay': f.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Gently Drifting Blush & Champagne Petals */}
      {petals.map((p) => (
        <svg
          key={p.id}
          viewBox="0 0 24 24"
          className="animate-petal absolute top-0 opacity-60"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--duration': p.duration,
              '--delay': p.delay,
            } as React.CSSProperties
          }
        >
          <path
            d="M12 2C16.5 5.5 19 10.5 17 16.5C15.5 20.5 12 22 12 22C12 22 8.5 20.5 7 16.5C5 10.5 7.5 5.5 12 2Z"
            fill={p.tint}
            fillOpacity="0.72"
          />
        </svg>
      ))}

      {/* Celebratory Petal & Starlight Burst when guests tap Send a Blessing */}
      <AnimatePresence>
        {blessingBurstKey > 0 && (
          <div
            key={blessingBurstKey}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {burstParticles.map((bp) => (
              <motion.span
                key={bp.id}
                initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                animate={{
                  x: bp.x,
                  y: bp.y,
                  scale: [0.2, 1.15, 0.7],
                  opacity: [1, 1, 0],
                  rotate: bp.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute block rounded-full"
                style={{
                  width: `${bp.size}px`,
                  height: `${bp.size * 1.35}px`,
                  backgroundColor: bp.color,
                  borderRadius: '60% 40% 60% 40%',
                  boxShadow: '0 0 14px rgba(240, 210, 139, 0.7)',
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
