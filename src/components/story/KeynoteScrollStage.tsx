"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import ParticlesBackground from "@/components/hero/ParticlesBackground";
import { GlassButton } from "@/components/liquid-glass";
import TrajectoryMarquee from "@/components/story/TrajectoryMarquee";

interface PortalBeat {
  number: string;
  word: string;
  line: string;
  accent: string;
}

const BEATS: PortalBeat[] = [
  {
    number: "01",
    word: "Escucho.",
    line: "Entiendo tu negocio, a tu equipo y dónde se pierde el tiempo.",
    accent: "text-[#7dd3fc]",
  },
  {
    number: "02",
    word: "Simplifico.",
    line: "Ordeno el caos con reglas claras antes de añadir software o IA.",
    accent: "text-[#00b4d8]",
  },
  {
    number: "03",
    word: "Automatizo.",
    line: "Conecto tus herramientas para devolver horas cada semana.",
    accent: "text-emerald-300",
  },
];

// Portal beats run from progress 0.22 to 1.00 (0.26 each)
const PORTAL_START = 0.22;
const BEAT_SPAN = (1 - PORTAL_START) / BEATS.length;

function PortalLayer({
  beat,
  index,
  progress,
}: {
  beat: PortalBeat;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = PORTAL_START + index * BEAT_SPAN;
  const mid = start + BEAT_SPAN * 0.5;
  const end = start + BEAT_SPAN;
  const isLast = index === BEATS.length - 1;

  const numScale = useTransform(
    progress,
    [start - 0.04, start + 0.06, mid, end],
    [0.52, 1, 2.7, 5.2]
  );
  const numOpacity = useTransform(
    progress,
    [start - 0.04, start + 0.05, mid - 0.02, mid + 0.06, end],
    [0, 0.9, 0.28, 0.06, 0]
  );

  const contentScale = useTransform(
    progress,
    [start - 0.02, start + 0.07, mid, end - 0.04, end],
    isLast ? [0.78, 0.94, 1, 1, 1] : [0.78, 0.94, 1, 1.04, 1.1]
  );
  const contentOpacity = useTransform(
    progress,
    [start - 0.02, start + 0.07, mid, end - 0.05, end],
    isLast ? [0, 0.92, 1, 1, 1] : [0, 0.92, 1, 0.9, 0]
  );
  const contentY = useTransform(
    progress,
    [start - 0.02, start + 0.08, end],
    isLast ? [26, 0, 0] : [26, 0, -22]
  );

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 sm:px-6">
      {/* Softly feathered portal numeral so zooming never hits a hard edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-24 flex items-center justify-center overflow-hidden [mask-image:radial-gradient(ellipse_72%_62%_at_50%_50%,#000_32%,transparent_92%)]"
      >
        <motion.span
          style={{ scale: numScale, opacity: numOpacity }}
          className="font-mono text-[clamp(7rem,26vw,16rem)] leading-none font-bold tracking-[-0.06em] text-white/18 select-none"
        >
          {beat.number}
        </motion.span>
      </div>

      <motion.div
        style={{
          scale: contentScale,
          opacity: contentOpacity,
          y: contentY,
        }}
        className="relative z-10 flex max-w-xl flex-col items-center text-center"
      >
        <span className={`font-mono text-sm font-semibold ${beat.accent}`}>
          {beat.number}
        </span>
        <h2 className="mt-1.5 text-5xl leading-none font-bold tracking-[-0.04em] text-white sm:text-7xl">
          {beat.word}
        </h2>
        <p className="mt-3.5 max-w-[30ch] text-base leading-relaxed text-[#cfd7e3] sm:text-xl">
          {beat.line}
        </p>
      </motion.div>
    </div>
  );
}

export default function KeynoteScrollStage() {
  const trackRef = useRef<HTMLElement>(null);
  const [heroInteractive, setHeroInteractive] = useState(true);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const shouldBeInteractive = latest < 0.2;
    if (shouldBeInteractive !== heroInteractive) {
      setHeroInteractive(shouldBeInteractive);
    }
  });

  // Hero morphs out smoothly on the very first scroll (0 -> 0.22)
  const portraitScale = useTransform(smoothProgress, [0, 0.2], [1, 0.52]);
  const portraitY = useTransform(smoothProgress, [0, 0.2], [0, -34]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.14, 0.22], [1, 0.65, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.22], [1, 0.92]);
  const heroY = useTransform(smoothProgress, [0, 0.22], [0, -28]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  // Portal chrome (ambient glow, 01 02 03 bar, trajectory marquee) fades in as Hero dissolves
  const portalChromeOpacity = useTransform(smoothProgress, [0.16, 0.28], [0, 1]);
  const portalChromeY = useTransform(smoothProgress, [0.16, 0.28], [18, 0]);
  const barScaleX = useTransform(smoothProgress, [PORTAL_START, 1], [0.06, 1]);

  return (
    <section
      id="inicio"
      ref={trackRef}
      aria-label="Presentación y proceso de trabajo"
      className="relative h-[225svh] w-full bg-transparent sm:h-[245svh]"
    >
      {/* Anchor target for #como-ayudo so clicking nav/Desliza lands right on 01 Escucho. */}
      <div
        id="como-ayudo"
        aria-hidden="true"
        className="pointer-events-none absolute top-[26%] left-0 h-px w-px"
      />

      <div className="sticky top-0 isolate flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-16 pb-14 sm:pt-20 sm:pb-7">
        {/* Shared ambient background field + particles */}
        <div
          aria-hidden="true"
          className="refraction-field pointer-events-none absolute inset-0 -z-20 [mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)]"
        />
        <ParticlesBackground />

        {/* LAYER 1: Hero keynote (visible at scroll = 0, dissolves immediately into 01 on scroll) */}
        <motion.div
          style={{
            opacity: heroOpacity,
            scale: heroScale,
            y: heroY,
          }}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-4 pt-12 pb-6 text-center sm:px-6 ${
            heroInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <motion.div
            style={{ scale: portraitScale, y: portraitY }}
            className="relative mb-4 origin-center sm:mb-5"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[#00b4d8]/22 blur-2xl"
            />
            <div className="relative size-44 overflow-hidden rounded-full border border-white/25 bg-[#071f3b] shadow-2xl sm:size-56">
              <img
                src="/juan-avatar.jpg"
                alt="Juan Salán Vila"
                className="h-full w-full scale-[1.08] object-cover"
              />
            </div>
          </motion.div>

          <p className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Juan Salán Vila
          </p>

          <h1 className="mt-2 max-w-[16ch] text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-white sm:text-6xl">
            Negocio, procesos e IA aplicada.
          </h1>

          <p className="mt-3.5 max-w-[38ch] text-base leading-relaxed text-[#b8c2d1] sm:text-lg">
            Hago tu trabajo más fácil aplicando tecnología con sentido.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <GlassButton
              asChild
              material="tinted"
              size="lg"
              icon={<ArrowRight />}
              className="bg-[#0050aa] text-white"
            >
              <a id="hero-cta" href="#contacto">
                Hablemos
              </a>
            </GlassButton>

            <GlassButton asChild material="clear" size="lg" tint={0.22}>
              <a href="#proyectos">Ver proyectos</a>
            </GlassButton>
          </div>

          <motion.a
            style={{ opacity: cueOpacity }}
            href="#como-ayudo"
            aria-label="Desliza para descubrir cómo ayudo"
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#8d99ab] transition-colors hover:text-white"
          >
            <span>Desliza</span>
            <ArrowDown className="size-3.5 text-[#00b4d8]" />
          </motion.a>
        </motion.div>

        {/* LAYER 2: Portal 01 -> 02 -> 03 emerging in-place as Hero fades */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
          <motion.div
            aria-hidden="true"
            style={{ opacity: portalChromeOpacity }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,80,170,0.28)_0%,rgba(0,180,216,0.1)_42%,transparent_70%)] sm:h-[480px] sm:w-[480px]"
          />

          <div className="relative flex h-[210px] w-full items-center justify-center sm:h-[250px]">
            {BEATS.map((beat, idx) => (
              <PortalLayer
                key={beat.number}
                beat={beat}
                index={idx}
                progress={smoothProgress}
              />
            ))}
          </div>

          <motion.div
            style={{ opacity: portalChromeOpacity, y: portalChromeY }}
            className="relative z-10 mt-3 flex flex-col items-center gap-1.5 sm:mt-4"
          >
            <div className="flex items-center gap-5 font-mono text-xs text-[#7c889b]">
              <span>01</span>
              <span>02</span>
              <span>03</span>
            </div>
            <div className="h-1 w-28 overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ scaleX: barScaleX }}
                className="h-full origin-left rounded-full bg-[#00b4d8]"
              />
            </div>
          </motion.div>
        </div>

        {/* Trajectory marquee + university credential anchored cleanly at the bottom */}
        <motion.div
          style={{ opacity: portalChromeOpacity, y: portalChromeY }}
          className="relative z-10 shrink-0"
        >
          <TrajectoryMarquee compact />
        </motion.div>
      </div>
    </section>
  );
}
