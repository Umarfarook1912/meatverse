'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Three tiled star layers. Far stars drift slowly, near stars faster, for depth. */
const LAYERS = [
  {
    size: '180px 180px',
    speed: '-6%',
    stars:
      'radial-gradient(1px 1px at 20px 30px, #fff, transparent), radial-gradient(1px 1px at 90px 120px, #ffffffaa, transparent), radial-gradient(1px 1px at 150px 60px, #ffffff88, transparent), radial-gradient(1px 1px at 60px 160px, #ffffffaa, transparent)',
  },
  {
    size: '260px 260px',
    speed: '-14%',
    stars:
      'radial-gradient(1.5px 1.5px at 40px 200px, #fff, transparent), radial-gradient(1.5px 1.5px at 210px 40px, #8cde1fcc, transparent), radial-gradient(1.5px 1.5px at 130px 130px, #fff, transparent)',
  },
  {
    size: '420px 420px',
    speed: '-26%',
    stars:
      'radial-gradient(2px 2px at 300px 90px, #ff2b2bcc, transparent), radial-gradient(2px 2px at 80px 330px, #fff, transparent), radial-gradient(2.5px 2.5px at 380px 380px, #8cde1f, transparent)',
  },
] as const;

export function StarField() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const far = useTransform(scrollYProgress, [0, 1], ['0%', LAYERS[0].speed]);
  const mid = useTransform(scrollYProgress, [0, 1], ['0%', LAYERS[1].speed]);
  const near = useTransform(scrollYProgress, [0, 1], ['0%', LAYERS[2].speed]);
  const offsets = [far, mid, near];

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {LAYERS.map((layer, index) => (
        <motion.div
          key={layer.size}
          className={index === 1 ? 'animate-glow absolute inset-x-0 top-0 h-[135%]' : 'absolute inset-x-0 top-0 h-[135%]'}
          style={{ backgroundImage: layer.stars, backgroundSize: layer.size, y: reduce ? 0 : offsets[index] }}
        />
      ))}
    </div>
  );
}
