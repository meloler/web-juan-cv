"use client";

import { GraduationCap } from "lucide-react";

function DagLogo() {
  return (
    <img
      src="/logos/dag.png"
      alt="Domingo Alonso Group"
      className="h-7 w-auto object-contain select-none sm:h-8"
    />
  );
}

function CaetanoLogo() {
  return (
    <img
      src="/logos/caetano.png"
      alt="Renault Caetano Fórmula Canarias"
      className="h-7 w-auto object-contain select-none sm:h-8"
    />
  );
}

function KrakenLogo() {
  return (
    <img
      src="/logos/kraken.png"
      alt="Kraken"
      className="h-9 w-auto object-contain select-none sm:h-10"
    />
  );
}

function VeintidosGradosLogo() {
  return (
    <img
      src="/logos/22grados.png"
      alt="22grados"
      className="h-6 w-auto object-contain select-none sm:h-7"
    />
  );
}

function SalanLogo() {
  return (
    <img
      src="/logos/salan.png"
      alt="Salán Producciones"
      className="h-7 w-auto object-contain select-none sm:h-8"
    />
  );
}

const LOGOS = [
  { id: "dag", label: "Domingo Alonso Group", node: <DagLogo /> },
  { id: "caetano", label: "Caetano Fórmula Canarias", node: <CaetanoLogo /> },
  { id: "kraken", label: "Kraken", node: <KrakenLogo /> },
  { id: "22grados", label: "22grados", node: <VeintidosGradosLogo /> },
  { id: "salan", label: "Salán Producciones", node: <SalanLogo /> },
];

export default function TrajectoryMarquee({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section
      aria-label="Trayectoria profesional y docencia"
      className={
        compact
          ? "bg-transparent py-2 sm:py-3"
          : "bg-transparent pt-2 pb-8 sm:pt-4 sm:pb-10"
      }
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-center text-xs font-medium text-[#8d99ab]">
          Trayectoria en negocio, tecnología y operaciones
        </p>
      </div>

      <div className="marquee-mask mt-3.5 overflow-hidden sm:mt-4">
        <div className="marquee-track items-center gap-12 px-6 sm:gap-16">
          {[...LOGOS, ...LOGOS].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              aria-label={item.label}
              className="flex shrink-0 items-center justify-center px-2 opacity-85 transition-opacity hover:opacity-100"
            >
              {item.node}
            </div>
          ))}
        </div>
      </div>

      {/* Single-line university professor credential */}
      <div className="mx-auto mt-4 max-w-2xl px-4 text-center sm:mt-5 sm:px-6">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#b8c2d1] sm:text-sm">
          <GraduationCap className="size-4 shrink-0 text-[#00b4d8]" />
          <strong className="font-semibold text-white">
            Profesor universitario
          </strong>
          <span className="text-[#8d99ab]">·</span>
          <span>Universidad del Atlántico Medio</span>
          <span className="text-[#8d99ab]">·</span>
          <span className="text-[#7dd3fc]">
            Sistemas, Negocio Digital e IA
          </span>
        </p>
      </div>
    </section>
  );
}
