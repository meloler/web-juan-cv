"use client";

import { type ReactNode, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Calculator,
  FolderKanban,
  Github,
  Globe,
  Mail,
  Megaphone,
  Receipt,
  Workflow,
} from "lucide-react";
import { GlassButton } from "@/components/liquid-glass";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import { SITE_LINKS } from "@/data/portfolio";

function MetaInlineLogo() {
  return (
    <span className="inline-flex items-center gap-1.5 align-baseline">
      <svg
        viewBox="0 0 120 78"
        fill="none"
        aria-hidden="true"
        className="inline-block h-[0.82em] w-auto shrink-0 translate-y-[0.06em]"
      >
        <defs>
          <linearGradient
            id="meta-infinity-grad"
            x1="8"
            y1="62"
            x2="112"
            y2="18"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0064E0" />
            <stop offset="50%" stopColor="#0082FB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path
          d="M34.2 10.5C21.8 10.5 11.5 23.2 8.8 39.6C6.4 54.4 13.8 67.5 26.2 67.5C36.6 67.5 44.2 58.6 54.4 42.3L60 33.4L65.6 42.3C75.8 58.6 83.4 67.5 93.8 67.5C106.2 67.5 113.6 54.4 111.2 39.6C108.5 23.2 98.2 10.5 85.8 10.5C75.5 10.5 68.1 18.6 60 31.3C51.9 18.6 44.5 10.5 34.2 10.5ZM34.5 21.8C40.7 21.8 46.1 28.4 53.3 39.9C44.9 52.8 38.7 56.2 27.6 56.2C20.5 56.2 18.4 48.2 19.8 39.8C21.5 29.3 27.4 21.8 34.5 21.8ZM85.5 21.8C92.6 21.8 98.5 29.3 100.2 39.8C101.6 48.2 99.5 56.2 92.4 56.2C81.3 56.2 75.1 52.8 66.7 39.9C73.9 28.4 79.3 21.8 85.5 21.8Z"
          fill="url(#meta-infinity-grad)"
        />
      </svg>
      <span>Meta</span>
    </span>
  );
}

interface DeckProject {
  id: string;
  index: string;
  title: string;
  renderedTitle?: ReactNode;
  oneLiner: string;
  flow: [string, string, string];
  detail: string;
  tech: string;
}

const DECK_PROJECTS: DeckProject[] = [
  {
    id: "documentos",
    index: "01",
    title: "Adiós al caos documental en tu negocio.",
    oneLiner: "Facturas y contratos ordenados solos en Drive.",
    flow: ["Correo + PDF", "Reglas + contexto", "Carpetas al día"],
    detail:
      "Sistema ad-hoc que lee el correo, aplica reglas deterministas e IA solo donde hay ambigüedad y archiva cada documento en su carpeta con revisión humana y detección de duplicados.",
    tech: "Gmail · Google Drive · Apps Script · OCR/IA",
  },
  {
    id: "anuncios",
    index: "02",
    title: "Anuncios en Meta en 5 minutos en lenguaje natural",
    renderedTitle: (
      <>
        Anuncios en <MetaInlineLogo /> en 5 minutos en lenguaje natural
      </>
    ),
    oneLiner: "Hablas con el agente y monta la campaña en Meta.",
    flow: ["Lenguaje natural", "OpenClaw + MCP", "Meta Ads API"],
    detail:
      "Agente conectado vía MCP y API a Meta Ads: describes público, presupuesto y fechas en una frase y prepara la campaña lista para tu aprobación.",
    tech: "OpenClaw · MCP · Meta Ads API",
  },
  {
    id: "web-crm",
    index: "03",
    title: "Que no se te pierda ninguna oportunidad de venta",
    oneLiner: "Actualiza contenidos y gestiona leads sin hacerlo a mano.",
    flow: ["Texto o imagen", "Flujo + Agente", "Web y CRM al día"],
    detail:
      "Automatización de fichas web, paso a histórico, captación de leads y actualización de CRM mediante APIs y asistentes conectados.",
    tech: "Next.js · APIs · CRM · Automatización",
  },
  {
    id: "facturas-jsv",
    index: "04",
    title: "Autónomo: Tu contabilidad y previsión trimestral, al día.",
    oneLiner: "Ingresos y gastos de Drive → previsión trimestral.",
    flow: ["Ingresos", "Gastos Drive", "Estimación trimestral"],
    detail:
      "Aplicación propia para autónomos que cruza ingresos y carpeta de gastos con reglas deterministas para anticipar el cierre trimestral (apoyo interno, no sustituye asesoría fiscal).",
    tech: "Next.js · Google Drive · Cálculo determinista",
  },
];

function FlowIcon({ id, step }: { id: string; step: number }) {
  if (id === "documentos") {
    return step === 0 ? (
      <Mail className="size-4 text-sky-400" />
    ) : step === 1 ? (
      <Workflow className="size-4 text-[#00b4d8]" />
    ) : (
      <FolderKanban className="size-4 text-emerald-400" />
    );
  }
  if (id === "anuncios") {
    return step === 0 ? (
      <Bot className="size-4 text-sky-400" />
    ) : step === 1 ? (
      <Workflow className="size-4 text-[#00b4d8]" />
    ) : (
      <Megaphone className="size-4 text-emerald-400" />
    );
  }
  if (id === "web-crm") {
    return step === 0 ? (
      <Bot className="size-4 text-sky-400" />
    ) : step === 1 ? (
      <Workflow className="size-4 text-[#00b4d8]" />
    ) : (
      <Globe className="size-4 text-emerald-400" />
    );
  }
  return step === 0 ? (
    <Receipt className="size-4 text-sky-400" />
  ) : step === 1 ? (
    <FolderKanban className="size-4 text-[#00b4d8]" />
  ) : (
    <Calculator className="size-4 text-emerald-400" />
  );
}

export default function ProjectsScrollDeck() {
  const [selected, setSelected] = useState<DeckProject | null>(null);

  return (
    <section
      id="proyectos"
      className="relative bg-transparent pt-6 pb-10 sm:pt-8 sm:pb-14"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Hecho. Probado. En uso.
          </h2>
          <p className="mt-2.5 text-sm text-[#a8b3c4] sm:text-base">
            Cuatro problemas reales resueltos con tecnología.
          </p>
        </div>

        {/* Apple-style sticky stacking card deck — always visible by default */}
        <div className="relative space-y-5 sm:space-y-6">
          {DECK_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 1, y: 0, scale: 1 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                top: `${76 + idx * 14}px`,
                zIndex: 10 + idx,
              }}
              className="refraction-band sticky rounded-3xl border border-white/14 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#7dd3fc]">
                    {project.index} / 04
                  </span>
                  <h3 className="mt-1 text-xl leading-snug font-bold tracking-[-0.025em] text-white sm:text-2xl">
                    {project.renderedTitle ?? project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#cfd7e3] sm:text-base">
                    {project.oneLiner}
                  </p>
                </div>

                <GlassButton
                  size="sm"
                  material="clear"
                  tint={0.24}
                  onClick={() => setSelected(project)}
                  className="shrink-0"
                >
                  Detalle
                </GlassButton>
              </div>

              {/* Clean 3-step visual flow — instant comprehension in 2 seconds */}
              <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                {project.flow.map((node, stepIdx) => (
                  <div
                    key={node}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#050608]/80 px-3.5 py-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FlowIcon id={project.id} step={stepIdx} />
                      <span className="truncate text-xs font-medium text-white sm:text-sm">
                        {node}
                      </span>
                    </div>
                    {stepIdx < 2 && (
                      <ArrowRight className="hidden size-3.5 shrink-0 text-[#6f7b8e] sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <GlassButton
            asChild
            size="md"
            material="clear"
            tint={0.22}
            icon={<Github />}
            iconPosition="start"
          >
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver más proyectos en GitHub
            </a>
          </GlassButton>
        </div>
      </div>

      {/* Optional concise detail dialog */}
      <GlassDialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <GlassDialogContent className="w-[min(32rem,calc(100%-2rem))]">
          {selected && (
            <>
              <GlassDialogTitle>
                {selected.renderedTitle ?? selected.title}
              </GlassDialogTitle>
              <GlassDialogDescription>
                {selected.oneLiner}
              </GlassDialogDescription>
              <div className="space-y-3 text-sm leading-relaxed text-[#cfd7e3]">
                <p>{selected.detail}</p>
                <p className="font-mono text-xs text-[#7dd3fc]">
                  {selected.tech}
                </p>
              </div>
              <GlassDialogFooter>
                <GlassDialogClose>Cerrar</GlassDialogClose>
                <GlassDialogClose
                  variant="solid"
                  onClick={() => {
                    setSelected(null);
                    document
                      .querySelector("#contacto")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Quiero algo así
                </GlassDialogClose>
              </GlassDialogFooter>
            </>
          )}
        </GlassDialogContent>
      </GlassDialog>
    </section>
  );
}
