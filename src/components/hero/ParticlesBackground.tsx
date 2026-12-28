"use client";

import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="pointer-events-none absolute inset-0 z-0 opacity-65"
      options={{
        background: {
          color: { value: "transparent" },
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            resize: true,
          },
          modes: {
            grab: {
              distance: 150,
              links: {
                opacity: 0.35,
              },
            },
          },
        },
        particles: {
          color: {
            value: ["#00b4d8", "#38bdf8", "#0050aa"],
          },
          links: {
            color: "#38bdf8",
            distance: 145,
            enable: true,
            opacity: 0.14,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: false,
            speed: 0.55,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 1000,
            },
            value: 38,
          },
          opacity: {
            value: 0.32,
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 2.5 },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
