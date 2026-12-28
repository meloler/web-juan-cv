"use client";

import {
  ArrowUpRight,
  ChevronDown,
  Github,
  Linkedin,
  Menu,
  MessageCircle,
} from "lucide-react";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import { SITE_LINKS } from "@/data/portfolio";

const PRIMARY_NAV = [
  { href: "#como-ayudo", label: "Cómo ayudo" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
] as const;

const navigateTo = (href: string) => {
  if (href.startsWith("http")) {
    window.open(href, "_blank", "noopener,noreferrer");
    return;
  }
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function NavBar() {
  return (
    <header className="fixed top-0 left-0 z-40 w-full">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050608]/95 via-[#050608]/70 to-transparent" />
      <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a
          href="#inicio"
          className="inline-flex h-10 shrink-0 items-center text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          JSV<span className="text-[#00b4d8]">.</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center md:flex"
        >
          <GlassDropdownMenu tempo="quick">
            <GlassButtonGroup
              aria-label="Secciones de la web"
              material="clear"
              size="md"
              tint={0.28}
            >
              {PRIMARY_NAV.map((item) => (
                <GlassButtonGroupItem key={item.href} asChild>
                  <a href={item.href}>{item.label}</a>
                </GlassButtonGroupItem>
              ))}
              <GlassButtonGroupSeparator />
              <GlassDropdownMenuTrigger asChild>
                <GlassButtonGroupItem aria-label="Enlaces externos">
                  <span>Más</span>
                  <ChevronDown />
                </GlassButtonGroupItem>
              </GlassDropdownMenuTrigger>
            </GlassButtonGroup>

            <GlassDropdownMenuContent align="end">
              <GlassDropdownMenuItem
                onSelect={() => navigateTo(SITE_LINKS.linkedin)}
              >
                <Linkedin />
                <span>LinkedIn</span>
                <ArrowUpRight className="ml-auto opacity-60" />
              </GlassDropdownMenuItem>
              <GlassDropdownMenuItem
                onSelect={() => navigateTo(SITE_LINKS.github)}
              >
                <Github />
                <span>GitHub</span>
                <ArrowUpRight className="ml-auto opacity-60" />
              </GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem
                onSelect={() => navigateTo(SITE_LINKS.whatsapp)}
              >
                <MessageCircle />
                <span>WhatsApp</span>
                <ArrowUpRight className="ml-auto opacity-60" />
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <GlassButton
            asChild
            material="tinted"
            size="md"
            className="bg-[#0050aa] text-white"
          >
            <a href="#contacto">Hablemos</a>
          </GlassButton>

          <div className="shrink-0 md:hidden">
            <GlassDropdownMenu tempo="quick">
              <GlassDropdownMenuTrigger
                aria-label="Abrir menú"
                className="w-10 shrink-0 !px-0"
              >
                <Menu />
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end">
                {PRIMARY_NAV.map((item) => (
                  <GlassDropdownMenuItem
                    key={item.href}
                    onSelect={() => navigateTo(item.href)}
                  >
                    {item.label}
                  </GlassDropdownMenuItem>
                ))}
                <GlassDropdownMenuSeparator />
                <GlassDropdownMenuItem
                  onSelect={() => navigateTo(SITE_LINKS.whatsapp)}
                >
                  <MessageCircle />
                  <span>WhatsApp</span>
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem
                  onSelect={() => navigateTo(SITE_LINKS.linkedin)}
                >
                  <Linkedin />
                  <span>LinkedIn</span>
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem
                  onSelect={() => navigateTo(SITE_LINKS.github)}
                >
                  <Github />
                  <span>GitHub</span>
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
