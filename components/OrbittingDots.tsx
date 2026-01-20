"use client";

import { motion } from "framer-motion";

interface OrbitingDotsProps {
  size?: number;
  count?: number;
}

export default function OrbitingDots({ size = 70, count = 6 }: OrbitingDotsProps) {
  const dots = Array.from({ length: count });

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      {dots.map((_, i) => {
        const angle = (360 / count) * i;
        return (
          <motion.div
            key={i}
            className="w-2 h-2 bg-white rounded-full absolute"
            style={{ transform: `rotate(${angle}deg) translate(${size}px)` }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8 + i, ease: "linear" }}
          />
        );
      })}
    </div>
  );
}
