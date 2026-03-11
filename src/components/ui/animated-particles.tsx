"use client";

import { motion } from "framer-motion";

const particles = [
  { left: "8%", top: "14%", size: 5, delay: 0.2, duration: 6.8 },
  { left: "21%", top: "28%", size: 4, delay: 1.2, duration: 7.4 },
  { left: "34%", top: "18%", size: 3, delay: 0.6, duration: 6.2 },
  { left: "42%", top: "44%", size: 4, delay: 1.6, duration: 7.6 },
  { left: "58%", top: "20%", size: 5, delay: 0.4, duration: 6.7 },
  { left: "66%", top: "36%", size: 4, delay: 1, duration: 7.1 },
  { left: "77%", top: "16%", size: 3, delay: 1.4, duration: 6.4 },
  { left: "84%", top: "42%", size: 4, delay: 0.8, duration: 7.8 },
  { left: "14%", top: "62%", size: 4, delay: 1.8, duration: 7.2 },
  { left: "28%", top: "76%", size: 5, delay: 0.9, duration: 6.6 },
  { left: "54%", top: "72%", size: 4, delay: 1.3, duration: 7.3 },
  { left: "74%", top: "78%", size: 5, delay: 0.3, duration: 6.9 },
];

export function AnimatedParticles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {particles.map((particle, index) => (
        <motion.span
          key={`${particle.left}-${particle.top}-${index}`}
          className="absolute rounded-full bg-gradient-to-br from-brand-sky/90 via-brand-cyan/70 to-brand-violet/70 shadow-[0_0_20px_rgba(103,182,255,0.4)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          initial={{ opacity: 0.18, scale: 0.85 }}
          animate={{
            opacity: [0.16, 0.56, 0.16],
            scale: [0.9, 1.2, 0.88],
            y: [0, -16, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
