"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ClosingReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center 45%"],
  });

  const line1Opacity = useTransform(scrollYProgress, [0, 0.45], [0.72, 1]);
  const line2Opacity = useTransform(scrollYProgress, [0.3, 0.8], [0.68, 1]);
  const subOpacity = useTransform(scrollYProgress, [0.55, 1], [0.65, 1]);

  return (
    <section
      ref={ref}
      className="bg-transparent px-4 py-14 text-center sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <motion.p
          style={{ opacity: line1Opacity }}
          className="text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-white sm:text-5xl"
        >
          La tecnología no va de complicar.
        </motion.p>
        <motion.p
          style={{ opacity: line2Opacity }}
          className="mt-1.5 text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[#7dd3fc] sm:text-5xl"
        >
          Va de liberar tiempo humano.
        </motion.p>
        <motion.p
          style={{ opacity: subOpacity }}
          className="mt-4 text-sm text-[#a8b3c4] sm:text-base"
        >
          Disfruto haciendo tu trabajo más fácil.
        </motion.p>
      </div>
    </section>
  );
}
