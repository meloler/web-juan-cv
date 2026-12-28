"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  Briefcase,
  Building2,
  Github,
  Linkedin,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassTabs,
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { SITE_LINKS, type VisitorMode } from "@/data/portfolio";

interface ContactSectionProps {
  mode: VisitorMode;
  onModeChange: (mode: VisitorMode) => void;
  prefilledMessage: string;
  onPrefilledMessageChange: (value: string) => void;
}

export default function ContactSection({
  mode,
  onModeChange,
  prefilledMessage,
  onPrefilledMessageChange,
}: ContactSectionProps) {
  const isCompany = mode === "empresa";

  return (
    <section
      id="contacto"
      className="relative isolate bg-transparent py-10 sm:py-14"
    >
      <div
        aria-hidden
        className="refraction-field pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[460px] opacity-55"
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
            Hablemos
          </h2>
          <p className="mt-2 text-sm text-[#a8b3c4] sm:text-base">
            Cuéntame qué proceso quieres mejorar o en qué proyecto puedo
            encajar.
          </p>

          <div className="mt-5 flex justify-center">
            <GlassTabs<VisitorMode>
              aria-label="Motivo de contacto"
              value={mode}
              onValueChange={onModeChange}
              size="sm"
              highlightClassName="bg-[#0050aa]"
              className="border border-white/10 bg-white/[0.06]"
              options={[
                {
                  value: "empresa",
                  label: "Mi empresa",
                  icon: <Building2 />,
                },
                {
                  value: "contratacion",
                  label: "Empleo",
                  icon: <Briefcase />,
                },
              ]}
            />
          </div>
        </div>

        <form
          action={SITE_LINKS.formSubmit}
          method="POST"
          className="surface-card-elevated mt-8 overflow-x-clip rounded-3xl p-5 sm:p-7"
        >
          <input
            type="hidden"
            name="_subject"
            value={
              isCompany
                ? "Consulta de empresa desde web-juan-cv.vercel.app"
                : "Oportunidad profesional desde web-juan-cv.vercel.app"
            }
          />
          <input
            type="hidden"
            name="tipo_consulta"
            value={isCompany ? "Empresa / Consultoría" : "Selección / Empleo"}
          />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input
            type="text"
            name="_honey"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field name="nombre" className="flex flex-col gap-1.5">
              <FieldLabel className="text-xs font-medium text-[#9aa6b8]">
                Nombre
              </FieldLabel>
              <GlassInput
                name="nombre"
                type="text"
                required
                size="lg"
                clearLabel="Borrar nombre"
                placeholder="Tu nombre"
                className="w-full"
              />
            </Field>

            <Field name="email" className="flex flex-col gap-1.5">
              <FieldLabel className="text-xs font-medium text-[#9aa6b8]">
                Email
              </FieldLabel>
              <GlassInput
                name="email"
                type="email"
                required
                size="lg"
                clearLabel="Borrar email"
                placeholder="tu@empresa.com"
                className="w-full"
              />
            </Field>
          </div>

          <label className="mt-4 flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#9aa6b8]">Mensaje</span>
            <textarea
              name="mensaje"
              required
              rows={4}
              value={prefilledMessage}
              onChange={(e) => onPrefilledMessageChange(e.target.value)}
              placeholder={
                isCompany
                  ? "¿Qué proceso o tarea repetitiva te gustaría simplificar?"
                  : "Cuéntame brevemente sobre el puesto o el equipo."
              }
              className="w-full resize-none rounded-2xl border border-white/15 bg-[#080a0f]/80 px-4 py-3 text-sm text-white placeholder:text-[#6f7b8e] outline-none transition-colors focus:border-[#00b4d8]"
            />
          </label>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <GlassButton
              type="submit"
              material="tinted"
              size="lg"
              icon={<Send />}
              className="w-full bg-[#0050aa] text-white sm:w-auto"
            >
              Enviar mensaje
            </GlassButton>
            <p className="text-center text-xs text-[#8d99ab] sm:text-right">
              Llega directo a mi correo vía FormSubmit.
            </p>
          </div>
        </form>

        <div className="mt-6 flex justify-center">
          <GlassButtonGroup
            aria-label="Canales de contacto directo"
            material="clear"
            size="md"
            tint={0.26}
          >
            <GlassButtonGroupItem asChild>
              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem asChild>
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="text-sky-400" />
                <span>LinkedIn</span>
              </a>
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem asChild>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
                <span>GitHub</span>
              </a>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>

        <footer className="mt-10 pb-[env(safe-area-inset-bottom)] text-center text-xs text-[#7c889b]">
          © {new Date().getFullYear()} Juan Salán Vila · Las Palmas de Gran
          Canaria
        </footer>
      </div>
    </section>
  );
}
