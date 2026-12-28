---
name: Juan Salán Vila Portfolio
description: Identidad oscura sobria de consultoría tecnológica con controles WebGL2 de Liquid Glass UI.
colors:
  canvas-obsidian: "#050608"
  surface-panel: "#0b0d12"
  surface-elevated: "#11151e"
  ink-primary: "#f2f4f8"
  ink-secondary: "#a2adbe"
  brand-ocean: "#0050aa"
  brand-ocean-deep: "#003878"
  accent-cyan: "#00b4d8"
  accent-sky: "#7dd3fc"
  focus-ring: "#3291ff"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  md: "16px"
  lg: "24px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.brand-ocean}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-clear:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  card-surface:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "24px"
  input-glass:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "48px"
---

# Design System: Juan Salán Vila Portfolio

## Overview

**Creative North Star: "Oscuridad Serena con Cristal Táctil"**

Este sistema preserva la identidad oscura moderna y sobria de `web-juan-cv` y añade el motor WebGL2 de **Liquid Glass UI** (`bilalgursen/liquid-glass`) exclusivamente en botones, menús, pestañas, acordeones, sliders, campos y diálogos interactivos. El contenido empresarial y metodológico lleva el protagonismo absoluto; el cristal aporta sensación tecnológica, respuesta física al puntero y claridad de jerarquía sin distraer la lectura.

Rechazos confirmados: neones estridentes de agencia de IA, robots genéricos, barras de porcentaje de habilidades, texto en degradado y cajas decorativas de cristal sobre paneles estructurales.

**Key Characteristics:**
- Lienzo oscuro profundo con contraste de lectura ≥ 4.5:1 y medida cómoda de párrafo (62–74ch).
- Controles interactivos reales de `bilalgursen/liquid-glass` instalados verbatim, nunca simulados con filtros CSS genéricos.
- Fondos ambientales azul/cyan sutiles detrás del cristal transparente para que la refracción WebGL2 muestre profundidad real.

## Colors

Paleta oscura de pizarra profunda con un acento principal azul oceánico y un acento secundario cyan técnico reservado para indicadores, enlaces y foco de datos.

### Primary
- **Ocean Action** (`#0050aa`): Botones principales tintados (`GlassButton`), pestaña activa (`GlassTabs`) y llamadas a la acción prioritarias.
- **Deep Atlantic** (`#003878`): Bandas de profundidad ambiental y realces sutiles en el caso transversal.

### Secondary
- **Technical Cyan** (`#00b4d8`): Punto de marca (`JSV.`), iconos de validación, pista activa del simulador y acentos puntuales.
- **Sky Signal** (`#7dd3fc`): Subtítulos de ficha, valores tabulares en el simulador y etiquetas de categoría sobre fondo oscuro.

### Neutral
- **Canvas Obsidian** (`#050608`): Fondo principal de la página.
- **Surface Panel** (`#0b0d12`): Tarjetas planas de contenido, proyectos, trayectoria y recomendaciones.
- **Surface Elevated** (`#11151e`): Tarjeta de identidad en hero, panel de rigor metodológico y contenedor del formulario.
- **Primary Ink** (`#f2f4f8`): Titulares y texto principal de alto contraste.
- **Secondary Ink** (`#a2adbe`): Texto secundario, descripciones y contexto.

### Named Rules
**The Refraction Ground Rule.** El cristal transparente (`material="clear"`) se coloca siempre sobre un campo con gradiente radial sutil (`.refraction-field` o `.refraction-band`) o contenido real; sobre superficies planas se usa `material="tinted"` con color propio.

## Typography

**Display Font:** Geist (fallback `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Geist (fallback `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** Geist Mono (fallback `ui-monospace, monospace`)

**Character:** Sans geométrica limpia y precisa para lectura larga sin fatiga, emparejada con monoespaciada exclusivamente para cifras tabulares (`tabular-nums`), fechas, estados de proyecto y etiquetas de categoría.

### Hierarchy
- **Display** (700, 3.5rem en escritorio / 2.25rem en móvil, line-height 1.06, tracking -0.03em): Titular principal del hero.
- **Headline** (700, 2.25rem / 1.875rem, line-height 1.15, tracking -0.025em): Títulos de sección, siempre limpios y sin cejas/kickers por encima.
- **Title** (600, 1.125rem–1.25rem, line-height 1.3): Títulos de proyecto, área de servicio y rol profesional.
- **Body** (400, 1rem / 0.875rem, line-height 1.65, medida máxima 62–74ch): Narrativa de casos, explicaciones y trayectoria.
- **Label** (500, 0.75rem, Geist Mono): Etiquetas de estado real de proyecto, periodos y lecturas numéricas tabulares.

## Layout

Contenedor centrado `max-w-6xl` (`1152px`) con relleno horizontal `16px` en móvil y `24px` en escritorio, ritmo vertical generoso (`80px–96px` por sección) y separadores `1px` en blanco al 7 %. En escritorio el hero combina 7 columnas de tesis y controles con 5 columnas de ficha humana; los proyectos se presentan en retícula de 2 columnas y las referencias en 3 columnas, colapsando limpiamente a 1 columna en móvil.

## Elevation & Depth

El sistema separa claramente los planos: los contenedores de contenido son planos con capas tonales sutiles (`#050608` → `#0b0d12` → `#11151e`) y bordes finos (`rgba(255,255,255,0.09)`), mientras que la profundidad óptica real, los reflejos especulares y el sombreado dinámico pertenecen a los controles WebGL2 de Liquid Glass.

## Shapes

- Controles interactivos de cristal (`GlassButton`, `GlassTabs`, `GlassButtonGroup`, `GlassInput`): cápsula completa (`9999px`).
- Tarjetas de proyectos, servicios y trayectoria: esquinas generosas (`16px` / `rounded-2xl`).
- Contenedores destacados (ficha hero, caso Salán, simulador, formulario): esquinas amplias (`24px` / `rounded-3xl`).
- Diálogos de cristal (`GlassDialog`): geometría nativa de `bilalgursen/liquid-glass` sin sobreescribir padding ni radios.

## Components

Los componentes interactivos combinan el motor verbatim `src/components/liquid-glass/` con paneles planos oscuros de alto contraste.

### Buttons
- **Shape:** Cápsula completa (`9999px`), altura uniforme por fila (`sm` 32px, `md` 40px, `lg` 48px).
- **Primary:** `GlassButton` con `material="tinted"` y fondo Ocean Action (`#0050aa`) con texto blanco.
- **Secondary:** `GlassButton` con `material="clear"` y `tint={0.22}` sobre fondos con textura/gradiente.
- **Spacing:** Separación mínima de `8px` (`gap-2`) entre botones independientes para evitar fusión accidental; acciones relacionadas agrupadas en `GlassButtonGroup`.

### Navigation
- Barra fija superior con identidad `JSV.`, menú principal en `GlassButtonGroup` + `GlassDropdownMenu` ("Más") en escritorio, botón CTA tintado y menú desplegable `GlassDropdownMenu` en móvil, todo alineado a una sola altura (`md` = `40px`).

### Cards / Containers
- Fondo `#0b0d12`, borde `1px solid rgba(255,255,255,0.09)` con realce sutil al pasar el cursor (`rgba(255,255,255,0.2)`), relleno interno de `24px`, sin tarjetas anidadas ni barras laterales de acento.

### Interactive Glass Controls
- **Tabs (`GlassTabs`):** Selector dual del hero, pestañas de problemas/servicios, filtros de catálogo y pestañas de trayectoria/docencia.
- **Accordion (`GlassAccordion variant="tiles"`):** Problemas frecuentes de pymes sobre banda de refracción.
- **Sliders (`RangeSlider`):** Cinco controles del simulador operativo en modo oscuro con `tabular-nums`.
- **Dialog (`GlassDialog`):** Ficha completa de cada caso con cuerpo desplazable en contenedor `min-h-0 overflow-y-auto`.
- **Inputs (`GlassInput`):** Campos del formulario de contacto envueltos en `Field` y `FieldLabel` de UI SDK.

## Do's and Don'ts

### Do:
- **Do** mantener los archivos dentro de `src/components/liquid-glass/` intactos y personalizarlos solo mediante props, `className` y `--glass-tint`.
- **Do** igualar el `size` de todos los controles Liquid Glass que compartan fila (`md` = 40px o `lg` = 48px) y dejar al menos `8px` entre botones separados.
- **Do** usar etiquetas de estado claras y honestas en cada proyecto y diferenciar siempre el aporte humano del desarrollo asistido.

### Don't:
- **Don't** envolver secciones enteras ni paneles de lectura larga en `GlassCard` ni reimplementar shaders propios.
- **Don't** usar texto en degradado, cejas/kickers sobre titulares, barras de porcentaje de habilidades ni métricas no validadas.
- **Don't** poner más de una palabra corta dentro de `GlassBadge`; para estados descriptivos usar píldoras planas con borde fino.
