"use client";

import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

interface ParticlesBackgroundProps {
  className?: string;
}

export default function ParticlesBackground({ className }: ParticlesBackgroundProps) {
  const particlesInit = useCallback(
    // @ts-expect-error: tsparticles Engine type is not exported, this is safe
    async (engine) => {
      await loadFull(engine);
    },
    []
  );

  return (
    <Particles
      className={className}
      id="tsparticles"
      init={particlesInit}
      options={{
        background: { color: { value: "#0a0a0a" } },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" } },
          modes: { repulse: { distance: 100, duration: 0.4 } },
        },
        particles: {
          color: { value: "#ffffff" },
          links: { enable: true, color: "#ffffff", distance: 150, opacity: 0.2 },
          move: { enable: true, speed: 0.5 },
          number: { value: 40 },
          opacity: { value: 0.3 },
          size: { value: { min: 1, max: 3 } },
        },
        detectRetina: true,
      }}
    />
  );
}
