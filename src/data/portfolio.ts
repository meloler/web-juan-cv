export type VisitorMode = "empresa" | "contratacion";

export type ProjectStatus =
  | "En producción"
  | "Herramienta interna"
  | "Automatización interna"
  | "Uso personal activo"
  | "Consultoría y discovery"
  | "Prototipo / Demo"
  | "Herramienta implementada"
  | "Aplicación propia"
  | "MVP"
  | "Beta"
  | "Funcional local"
  | "Experimento"
  | "Repositorio documental";

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  audience: string;
  solution: string;
  myContribution: string;
  evidenceAndLimits: string;
  stack: string[];
  publicUrl?: string;
  publicUrlLabel?: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  category: "Operaciones y datos" | "IA y agentes" | "Web y producto" | "Docencia y conocimiento";
  description: string;
  status: ProjectStatus;
  note: string;
  publicUrl?: string;
}

export interface BusinessPain {
  id: string;
  pain: string;
  approach: string;
  area: string;
  exampleCaseId?: string;
}

export interface ServiceArea {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ExperienceEntry {
  id: string;
  period: string;
  organization: string;
  role: string;
  sector: string;
  summary: string;
  highlights: string[];
  featured: boolean;
  type: "docencia" | "consultoria" | "negocio";
}

export interface RecommendationSummary {
  id: string;
  author: string;
  context: string;
  date: string;
  summary: string;
}

export interface TechGroup {
  id: string;
  category: string;
  usageLevel: "Uso directo habitual" | "Diseño, operación y desarrollo asistido";
  items: string[];
}

export const SITE_LINKS = {
  email: "juansalanvila@gmail.com",
  formSubmit: "https://formsubmit.co/juansalanvila@gmail.com",
  whatsapp: "https://wa.me/34685101737",
  linkedin: "https://www.linkedin.com/in/juansv/",
  linkedinRecommendations:
    "https://www.linkedin.com/in/juansv/details/recommendations/?detailScreenTabIndex=0",
  github: "https://github.com/meloler",
  salanWeb: "https://salanproducciones.com/",
} as const;

export const HERO_PATHS: Record<
  VisitorMode,
  {
    headline: string;
    lead: string;
    focusTitle: string;
    focusPoints: string[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  }
> = {
  empresa: {
    headline: "Ayudo a las empresas a trabajar mejor gracias a la tecnología.",
    lead: "Conecto negocio, personas, datos e inteligencia artificial para simplificar procesos, automatizar tareas repetitivas y construir soluciones digitales ajustadas a tus recursos.",
    focusTitle: "Qué resuelvo como colaborador tecnológico externo",
    focusPoints: [
      "Ordeno procesos antes de introducir software o IA: primero el problema operativo, después la herramienta.",
      "Automatizo facturas, correos, documentación, captación de leads y herramientas internas para pymes y autónomos.",
      "Acompaño a tu equipo en la adopción para que la tecnología devuelva tiempo sin añadir complejidad.",
    ],
    primaryCtaLabel: "Hablemos de tu empresa",
    primaryCtaHref: "#contacto",
    secondaryCtaLabel: "Ver casos reales",
    secondaryCtaHref: "#proyectos",
  },
  contratacion: {
    headline: "Perfil híbrido entre negocio, operaciones, producto e IA aplicada.",
    lead: "Combino experiencia en consultoría tecnológica, operaciones internacionales, CRM/datos, gestión de producto y docencia universitaria para traducir necesidades de negocio en sistemas funcionales.",
    focusTitle: "Encaje en equipos y organizaciones",
    focusPoints: [
      "Roles de consultoría tecnológica, transformación digital, operaciones de negocio, producto digital o adopción de IA.",
      "Interlocución directa entre dirección, usuarios no técnicos, proveedores y equipos de desarrollo.",
      "Dirección de desarrollo asistido por IA con rigor funcional, criterios de aceptación y documentación mantenible.",
    ],
    primaryCtaLabel: "Contactar para una oportunidad",
    primaryCtaHref: "#contacto",
    secondaryCtaLabel: "Explorar trayectoria",
    secondaryCtaHref: "#trayectoria",
  },
};

export const TRUST_ORGANIZATIONS = [
  { name: "Universidad del Atlántico Medio", role: "Profesor universitario" },
  { name: "Salán Producciones", role: "Transformación digital y operaciones" },
  { name: "Cognitia Tech", role: "Consultoría tecnológica" },
  { name: "Caetano Fórmula Canarias", role: "Datos, CRM y marketing" },
  { name: "SQUAADS", role: "Producto digital" },
  { name: "Kraken", role: "Operaciones y cliente (remoto)" },
  { name: "Ducati Canarias · Domingo Alonso", role: "Marketing y negocio" },
] as const;

export const SIX_DIMENSIONS = [
  {
    id: "negocio",
    title: "Entiendo el negocio",
    text: "Experiencia directa en ventas, marketing, atención al cliente, operaciones, presupuestos, proveedores y coordinación. La tecnología solo sirve si aporta rentabilidad y orden.",
  },
  {
    id: "procesos",
    title: "Optimizo procesos",
    text: "Detecto tareas repetitivas, sistemas desconectados, cuellos de botella, errores evitables e información dispersa entre correo, hojas de cálculo y mensajería.",
  },
  {
    id: "soluciones",
    title: "Construyo soluciones",
    text: "Diseño aplicaciones internas, automatizaciones, webs, integraciones y prototipos mediante desarrollo asistido por IA y herramientas ya consolidadas.",
  },
  {
    id: "ia",
    title: "IA aplicada con criterio",
    text: "Trabajo con agentes conectados a herramientas, OCR, ingeniería de contexto y revisión humana, eligiendo reglas deterministas cuando la IA no es necesaria.",
  },
  {
    id: "docencia",
    title: "Enseño y traduzco",
    text: "Como profesor universitario convierto conceptos técnicos complejos en explicaciones claras y prácticas para que equipos no técnicos trabajen con autonomía.",
  },
  {
    id: "producto",
    title: "Mentalidad de producto",
    text: "Traduzco necesidades reales en requisitos claros, recorridos de usuario, prioridades, pruebas de aceptación y entregas incrementales utilizables.",
  },
] as const;

export const BUSINESS_PAINS: BusinessPain[] = [
  {
    id: "facturas",
    pain: "«Pierdo demasiado tiempo gestionando facturas y correos.»",
    approach:
      "Automatización administrativa desde el correo a la nube, extracción de datos, clasificación por proveedor y mes, detección de duplicados y revisión humana de casos ambiguos.",
    area: "Automatización documental",
    exampleCaseId: "facturas-ordenadas",
  },
  {
    id: "dispersion",
    pain: "«Tengo toda la información repartida entre WhatsApp, Excel y correo.»",
    approach:
      "Centralización de circuitos, definición de una fuente de verdad y diseño de flujos estructurados o herramientas internas según la viabilidad real de cada integración.",
    area: "Operaciones y herramientas internas",
    exampleCaseId: "salan-control",
  },
  {
    id: "visibilidad",
    pain: "«No sé qué está pasando realmente en mi empresa.»",
    approach:
      "Ordenación de datos operativos y comerciales en cuadros de mando claros para seguir caja, embudos, cargas de trabajo o liquidaciones sin improvisar.",
    area: "Datos y Business Intelligence",
    exampleCaseId: "facturas-jsv",
  },
  {
    id: "repetitivas",
    pain: "«Mi equipo pierde horas haciendo siempre las mismas tareas.»",
    approach:
      "Mapeo del flujo real, eliminación de pasos redundantes, automatizaciones deterministas e incorporación selectiva de asistentes conectados a vuestras herramientas.",
    area: "Automatización e IA aplicada",
    exampleCaseId: "joselito-openclaw",
  },
  {
    id: "leads",
    pain: "«Recibo clientes potenciales, pero no hago seguimiento adecuado.»",
    approach:
      "Implantación o ajuste de CRM (Zoho, HubSpot u opciones ligeras), captación automática de leads, coordinación marketing-ventas y mejora de conversión.",
    area: "CRM y captación",
  },
  {
    id: "software",
    pain: "«Los programas existentes no encajan con cómo funciona mi negocio.»",
    approach:
      "Evaluación honesta de alternativas antes de desarrollar: configurar lo que ya existe si basta, o diseñar y construir una aplicación interna a medida por fases.",
    area: "Consultoría y producto a medida",
    exampleCaseId: "ticketing-consultoria",
  },
  {
    id: "empezar-ia",
    pain: "«Quiero utilizar IA, pero no sé por dónde empezar sin perder control.»",
    approach:
      "Diagnóstico práctico, priorización de casos con menor riesgo y mayor utilidad, piloto acotado con permisos controlados y formación directa al equipo.",
    area: "Adopción de IA y formación",
    exampleCaseId: "uni-slides",
  },
  {
    id: "sin-ti",
    pain: "«No tengo un responsable tecnológico en la empresa.»",
    approach:
      "Acompañamiento externo continuo para tomar decisiones tecnológicas con criterio, coordinar proveedores técnicos y avanzar en digitalización al ritmo de la empresa.",
    area: "Colaborador tecnológico externo",
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: "consultoria",
    title: "Consultoría tecnológica y procesos",
    summary:
      "Diagnóstico operativo, discovery con usuarios, análisis funcional y selección proporcional de soluciones antes de gastar presupuesto en software.",
    deliverables: [
      "Mapa de procesos y cuellos de botella",
      "Requisitos funcionales y secuencia de entregas",
      "Evaluación de viabilidad, costes y riesgos",
    ],
  },
  {
    id: "automatizacion",
    title: "Automatización e integraciones",
    summary:
      "Conexión de correo, formularios, documentos, hojas de cálculo y aplicaciones para reducir trabajo mecánico y errores administrativos.",
    deliverables: [
      "Flujos en Google Workspace, Apps Script, Power Platform o n8n",
      "Extracción y clasificación documental con revisión humana",
      "Notificaciones, archivos y sincronización entre herramientas",
    ],
  },
  {
    id: "ia-herramientas",
    title: "IA aplicada y herramientas internas",
    summary:
      "Aplicaciones web internas y asistentes conectados a herramientas reales bajo reglas claras, permisos mínimos y separación entre lógica determinista e IA.",
    deliverables: [
      "Pequeños ERP internos, control operativo y dashboards",
      "Asistentes y flujos agénticos con aprobación humana",
      "Prototipos validados paso a paso antes de escalar",
    ],
  },
  {
    id: "crm-formacion",
    title: "CRM, negocio digital y formación",
    summary:
      "Alineación entre marketing, captación comercial, datos y capacitación práctica para que las personas adopten las herramientas con criterio propio.",
    deliverables: [
      "Ordenación de embudos, CRM y analítica de negocio",
      "Webs orientadas a actividad real y mantenimiento ágil",
      "Formación y talleres prácticos para equipos no técnicos",
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "salan-control",
    title: "Salán Control",
    subtitle: "Gestión operativa de conciertos, taquilla, gastos y liquidaciones",
    category: "ERP interno · Operaciones",
    status: "Herramienta interna",
    summary:
      "Aplicación interna diseñada para trasladar la operativa real de conciertos y giras de una pequeña promotora a un flujo móvil rápido para sala y de control para administración.",
    problem:
      "Gestionar ventas online y en taquilla, reservas, invitaciones, gastos comunes y por concierto, cierres de caja y liquidaciones requiere velocidad en puerta y trazabilidad posterior para calcular resultados.",
    audience: "Personal de sala/taquilla (móvil) y administración de promotora cultural.",
    solution:
      "Sistema interno con roles diferenciados, registro de ventas, cobro de reservas, imputación de gastos, control de caja/TPV, cálculo de resultados y exportación, explorando integraciones con Drive, correo y mensajería.",
    myContribution:
      "Conocimiento directo de la operación de conciertos, definición de reglas de negocio (separación entre caja y beneficio, permisos de sala vs administración), priorización móvil, supervisión y aceptación. El desarrollo técnico y pruebas fueron asistidos con Codex.",
    evidenceAndLimits:
      "MVP y despliegues históricos documentados con arquitectura de permisos, auditoría y revisión humana. La adopción continuada y las integraciones de captura automatizada están en revisión; las pruebas de registro por agente fueron limitadas y no implican fiabilidad total.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase / PostgreSQL", "Vercel", "Drive / OCR"],
  },
  {
    id: "facturas-ordenadas",
    title: "Facturas Ordenadas",
    subtitle: "Automatización administrativa y clasificación documental desde correo",
    category: "Automatización documental · OCR",
    status: "Automatización interna",
    summary:
      "Flujo administrativo para detectar facturas y justificantes en Gmail, clasificarlos por tipo, mes y proveedor en Google Drive y detectar duplicados antes del cierre.",
    problem:
      "Revisar manualmente correos con adjuntos, distinguir facturas de tickets o documentos ambiguos y archivarlos sin duplicidades consumía tiempo y complicaba los cierres trimestrales.",
    audience: "Administración de microempresa y gestión de autónomo.",
    solution:
      "Integración de Gmail, Google Drive y Google Apps Script con extracción de texto y OCR asistido por IA en iteraciones del flujo, conservando originales y separando casos dudosos para revisión humana.",
    myContribution:
      "Detección del problema administrativo, definición de reglas y muestras reales de negocio, criterios para evitar confusiones emisor/destinatario y validación de resultados.",
    evidenceAndLimits:
      "En una auditoría puntual sobre un lote de 640 documentos (asistida por agentes) se detectaron 71 copias adicionales idénticas por contenido. Ese dato acota el lote auditado y no representa un porcentaje global de ahorro ni precisión certificada.",
    stack: ["Gmail", "Google Drive", "Google Apps Script", "OCR / Document AI"],
  },
  {
    id: "joselito-openclaw",
    title: "Joselito · Agente personal con OpenClaw",
    subtitle: "Asistente operativo conectado a herramientas reales bajo control humano",
    category: "IA agéntica · Productividad",
    status: "Uso personal activo",
    summary:
      "Entorno propio sobre servidor VPS donde un asistente conectado a herramientas cotidianas ayuda a recuperar información dispersa, resumir pendientes y coordinar trabajo con límites de seguridad.",
    problem:
      "Perder foco saltando continuamente entre correo, repositorios, analítica, campañas y notas dispersas para preparar tareas diarias.",
    audience: "Uso personal diario y laboratorio práctico de IA agéntica aplicada a negocio.",
    solution:
      "Despliegue en servidor propio conectado por Telegram y flujos con Google Workspace y distintas herramientas de trabajo (como GitHub, Vercel, analítica o publicidad en distintas pruebas), separando consultas seguras de acciones sensibles.",
    myContribution:
      "Diseño del entorno, selección de casos útiles, operación e iteración sobre fallos reales, ingeniería de contexto, organización de skills, protocolos MCP y reglas de permisos humanos.",
    evidenceAndLimits:
      "En uso personal y experimentación continua desde febrero de 2026. No todas las herramientas probadas en el tiempo permanecen conectadas simultáneamente; su valor es demostrar IA práctica más allá del chat.",
    stack: ["OpenClaw", "VPS", "Telegram", "Google Workspace", "MCP", "Ingeniería de contexto"],
  },
  {
    id: "ticketing-consultoria",
    title: "Empresa de ticketing (caso anonimizado)",
    subtitle: "Discovery funcional y arquitectura antes de escribir una sola línea de código",
    category: "Consultoría funcional · Procesos",
    status: "Consultoría y discovery",
    summary:
      "Trabajo de análisis de procesos y diseño de arquitectura para ordenar expedientes de venta, liquidaciones, anticipos, facturación y justificantes entre varias plataformas.",
    problem:
      "Preparar liquidaciones y expedientes combinando distintas plataformas de venta de entradas, facturación y justificantes generaba circuitos confusos y riesgo de mezclar estados.",
    audience: "Equipo administrativo y gerencia de una empresa del sector ticketing.",
    solution:
      "Mapeo completo de circuitos reales y excepciones, distinción estricta entre factura preparada y pago confirmado, diseño de integraciones autorizadas (plataformas de ticketing, ERP de facturación y archivo) y plan de entregas por fases.",
    myContribution:
      "Entrevistas de discovery, reconstrucción y validación de flujos con usuarios, criterios funcionales, descarte razonado de herramientas no adecuadas para este caso (como n8n) y planificación por fases. La propuesta técnica base (Django/PostgreSQL/VPS) se elaboró con apoyo de Codex.",
    evidenceAndLimits:
      "Caso anonimizado por confidencialidad. Documenta discovery y arquitectura funcional; no se acredita software operativo ni despliegue en producción.",
    stack: ["Análisis funcional", "Mapeo de procesos", "Integraciones API", "Arquitectura por fases"],
  },
  {
    id: "salan-producciones-web",
    title: "Salán Producciones Web",
    subtitle: "Presencia digital orientada a venta de entradas y mantenimiento ágil",
    category: "Web · Marketing · Automatización",
    status: "En producción",
    summary:
      "Renovación de la web corporativa de la promotora musical con fichas de conciertos, landings de giras, enlaces directos de compra y paso automatizado a histórico.",
    problem:
      "Mantener actualizada la programación de conciertos y giras, facilitar la búsqueda por ciudad y gestionar el paso a eventos pasados sin procesos pesados ni dependencia técnica lenta.",
    audience: "Público asistente a conciertos, programadores, medios y equipo interno.",
    solution:
      "Arquitectura ligera en HTML/CSS/JS desplegada con GitHub y Vercel, scripts de automatización para archivar conciertos pasados, datos estructurados, SEO técnico y enfoque mobile-first.",
    myContribution:
      "Estrategia editorial y comercial, criterio de navegación orientada a venta de entradas, prioridades de UX, revisión de accesibilidad y rendimiento, y supervisión del desarrollo asistido.",
    evidenceAndLimits:
      "Web corporativa publicada y verificable en salanproducciones.com. No se publican cifras de incremento de ventas ni comparativas SEO al no haber una serie histórica homogénea.",
    stack: ["HTML / CSS / JS", "GitHub", "Vercel", "SEO técnico", "Automatización editorial"],
    publicUrl: "https://salanproducciones.com/",
    publicUrlLabel: "Visitar salanproducciones.com",
  },
  {
    id: "afilao",
    title: "Afilao · Carta digital y reservas",
    subtitle: "Prototipo móvil de reservas y agenda de mesas compatible con operativa local",
    category: "Hostelería · UX · Producto",
    status: "Prototipo / Demo",
    summary:
      "Propuesta de carta digital móvil, reserva rápida con referencia y panel de agenda/mesas pensado para no obligar al restaurante a sustituir su TPV actual.",
    problem:
      "Ofrecer al comensal una reserva clara desde el móvil y dar al propietario control de turnos y mesas sin romper su operativa con el TPV existente.",
    audience: "Pequeño negocio de hostelería y sus clientes.",
    solution:
      "Interfaz móvil de carta y reserva (fecha, comensales, hora y código de referencia) más vista de gestión de agenda y plano de mesas, trabajando persistencia real en variante con Cloudflare D1/Drizzle frente a demo simulada.",
    myContribution:
      "Definición de reglas del establecimiento, experiencia móvil, compatibilidad operativa con TPV Ágora y criterio clave para distinguir una demo visual de un sistema persistente compartido entre dispositivos.",
    evidenceAndLimits:
      "Prototipo funcional y demo de concepto; no gestiona reservas reales activas del establecimiento ni envío de correos en producción.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Cloudflare D1 / Drizzle", "Vercel Preview"],
  },
  {
    id: "uni-slides",
    title: "Uni-Slides",
    subtitle: "Generación de presentaciones universitarias interactivas con vista de docente",
    category: "EdTech · Productividad docente",
    status: "Herramienta implementada",
    summary:
      "Motor propio que transforma temarios en Markdown en presentaciones interactivas con revelado progresivo, notas de orador por pulso y exportación a HTML portátil, PDF y PPTX.",
    problem:
      "Dedicar un tiempo desproporcionado a maquetar diapositivas mecánicamente en lugar de enfocar el esfuerzo en el contenido pedagógico y los casos prácticos de clase.",
    audience: "Uso docente propio en clases universitarias y formación.",
    solution:
      "CLI en Node con flujos asistidos que genera tarjetas guiadas, diagramas Mermaid, vista de profesor sincronizada y exportaciones automatizadas mediante Playwright y PptxGenJS.",
    myContribution:
      "Diseño pedagógico, estructura didáctica para sesiones de 60 minutos, criterios de legibilidad en aula y experiencia de presentador. Construcción técnica asistida por IA.",
    evidenceAndLimits:
      "Herramienta implementada y documentada en GitHub; el ahorro exacto de horas de preparación y la calidad final de cada exportación dependen de la revisión docente.",
    stack: ["Node.js", "Playwright", "PptxGenJS", "Mermaid", "HTML / CSS", "IA asistida"],
  },
  {
    id: "facturas-jsv",
    title: "Facturas JSV",
    subtitle: "ERP personal ligero para control económico y fiscal de autónomo",
    category: "Control económico · Autónomos",
    status: "Aplicación propia",
    summary:
      "Aplicación propia para centralizar ingresos, gastos, adjuntos, importaciones CSV y previsiones trimestrales en un solo lugar.",
    problem:
      "Tener facturas emitidas, gastos, justificantes y estimaciones fiscales repartidos entre hojas sueltas y carpetas dificultaba anticipar cierres.",
    audience: "Uso propio como profesional autónomo.",
    solution:
      "Panel web con importación de movimientos, gestión de adjuntos, archivo ordenado y vista de previsiones para preparar documentación antes de pasarla a gestoría.",
    myContribution:
      "Especificación desde la necesidad real diaria, priorización de mejoras a partir de errores reales (envíos fallidos y migración de almacenamiento) y validación operativa.",
    evidenceAndLimits:
      "Aplicación propia con despliegue histórico en Vercel; es una herramienta de control interno, no un asesor fiscal ni sustituto de revisión contable profesional.",
    stack: ["Next.js", "React", "Google Drive", "CSV", "Vercel"],
  },
];

export const EXTENDED_CATALOG: CatalogItem[] = [
  {
    id: "agenda-cultural-gc",
    title: "Agenda Cultural Gran Canaria",
    category: "Operaciones y datos",
    description:
      "Centralización de eventos y planes de ocio con scraping, normalización, clasificación, trazabilidad de origen y vista mobile-first.",
    status: "Funcional local",
    note: "Piloto de 64 fichas procesadas; diferencia precio desconocido de gratis. No cubre todavía toda la isla.",
  },
  {
    id: "radar-lpgc",
    title: "Radar LPGC",
    category: "IA y agentes",
    description:
      "Monitorización de prensa local, selección de noticias relevantes y resúmenes programados para seguimiento informativo.",
    status: "Beta",
    note: "Diseño con cadencia configurable y feedback; fiabilidad de cobertura en verificación.",
  },
  {
    id: "owl-studios",
    title: "Extracción operativa desde mensajería (agencia)",
    category: "Operaciones y datos",
    description:
      "Diseño funcional para extraer tareas, responsables y fechas a partir de conversaciones de equipo en WhatsApp.",
    status: "Consultoría y discovery",
    note: "Fase de diseño; se documentó que la integración directa de grupos existentes no estaba acreditada.",
  },
  {
    id: "gpi-saas",
    title: "GPI SaaS MVP",
    category: "Web y producto",
    description:
      "Prototipo de gestión de activos publicitarios, estados, soportes, mapas y dashboards operativos.",
    status: "MVP",
    note: "Ejercicio práctico de producto digital; sin clientes en producción acreditados.",
  },
  {
    id: "chatvoz",
    title: "Chatvoz v2 / Voice Booking Agent",
    category: "IA y agentes",
    description:
      "Exploración de agentes de voz para reservas en pymes combinando conversación con validación determinista en backend.",
    status: "Prototipo / Demo",
    note: "Principio clave: la disponibilidad la confirma la lógica del backend, nunca el modelo de lenguaje.",
  },
  {
    id: "iip",
    title: "Investment Intelligence Platform",
    category: "Operaciones y datos",
    description:
      "Biblioteca documental con búsqueda FTS5, seguimiento de tesis y valoración DCF determinista en React/Vite + FastAPI.",
    status: "Funcional local",
    note: "Auditoría de 197 originales en 11 módulos y 21 pruebas pasadas con datos de demo; pendiente de despliegue remoto.",
  },
  {
    id: "superahorro",
    title: "SuperAhorro Canarias",
    category: "Web y producto",
    description:
      "Comparador experimental de precios, normalización de unidades y listas de compra en supermercados.",
    status: "MVP",
    note: "Cobertura parcial y pruebas de preparación de cesta sin compra automática.",
  },
  {
    id: "repaso-tcp",
    title: "Repaso TCP",
    category: "Docencia y conocimiento",
    description:
      "Plataforma interactiva de repaso académico con 100 preguntas documentadas, explicaciones y seguimiento de progreso.",
    status: "Funcional local",
    note: "Herramienta educativa local pendiente de revisión académica final.",
  },
  {
    id: "meta-ads-auto",
    title: "Flujos asistidos para Meta Ads y captación",
    category: "IA y agentes",
    description:
      "Uso práctico de agentes para estructurar campañas por ciudad, presupuestos, segmentación y revisión de píxel, además de automatización de leads con Sheets/Apps Script.",
    status: "Automatización interna",
    note: "Flujo operativo interno y experimentación; no se presenta como servicio comercial empaquetado.",
  },
  {
    id: "openclaw-docs",
    title: "OpenClaw Docs Consolidated",
    category: "Docencia y conocimiento",
    description:
      "Consolidación estructurada de 687 archivos de documentación oficial de OpenClaw para consulta humana y de agentes.",
    status: "Repositorio documental",
    note: "Base documental mantenida para acelerar contexto; no es un sistema RAG evaluado en producción.",
  },
];

export const SALAN_PILLARS = [
  {
    area: "Administración y facturas",
    detail: "Ordenación de correo, justificantes, archivo documental y preparación de cierres.",
  },
  {
    area: "Conciertos y taquilla",
    detail: "Herramientas internas para reservas, taquilla, gastos por evento y liquidaciones de giras.",
  },
  {
    area: "Web y venta de entradas",
    detail: "Web corporativa ligera, landings por gira y automatización del histórico de conciertos.",
  },
  {
    area: "Marketing y captación",
    detail: "Campañas digitales, newsletter, captación de leads y analítica conectada a la agenda.",
  },
  {
    area: "Proveedores y producción",
    detail: "Coordinación operativa con técnicos, salas, colaboradores y materiales de eventos reales.",
  },
  {
    area: "Asistentes y criterio de datos",
    detail: "Apoyo con automatizaciones e IA siempre con supervisión humana y foco en liberar tiempo directivo.",
  },
] as const;

export const METHODOLOGY_STEPS = [
  {
    step: "1",
    title: "Escuchar y entender",
    description:
      "Conocer el negocio, sus personas, clientes, herramientas actuales y restricciones reales antes de opinar.",
  },
  {
    step: "2",
    title: "Analizar",
    description:
      "Mapear flujos reales, detectar fricciones, datos dispersos, tareas repetitivas y las excepciones que nadie documenta.",
  },
  {
    step: "3",
    title: "Priorizar",
    description:
      "Valorar impacto, esfuerzo, coste y riesgo para elegir la solución más simple que resuelva de verdad el problema.",
  },
  {
    step: "4",
    title: "Diseñar",
    description:
      "Definir roles, reglas de negocio, requisitos funcionales, recorridos de usuario y criterios claros de aceptación.",
  },
  {
    step: "5",
    title: "Construir e integrar",
    description:
      "Aprovechar herramientas existentes cuando convenga o desarrollar por fases con asistencia de IA y especialistas si hace falta.",
  },
  {
    step: "6",
    title: "Validar y formar",
    description:
      "Probar casos reales y excepciones, revisar permisos, documentar decisiones y acompañar al equipo para que lo adopte.",
  },
  {
    step: "7",
    title: "Medir y evolucionar",
    description:
      "Establecer referencias antes y después, vigilar costes, mantenimiento e incidencias y simplificar lo que sobre.",
  },
] as const;

export const HARNESS_PRINCIPLES = [
  {
    title: "Fuentes de verdad y contexto limpio",
    detail:
      "Especificaciones funcionales, AGENTS.md, decisiones de arquitectura (ADR) e invariantes de datos sin contradicciones.",
  },
  {
    title: "Reglas deterministas primero, IA donde aporta",
    detail:
      "Los cálculos fiscales, disponibilidad de reservas o cierres de caja se resuelven con lógica determinista; la IA asiste donde hay lenguaje o ambigüedad.",
  },
  {
    title: "Criterios de aceptación antes de construir",
    detail:
      "Separar «factura preparada» de «pago confirmado», «precio desconocido» de «gratis» o una demo visual de persistencia compartida.",
  },
  {
    title: "Permisos mínimos y control humano",
    detail:
      "Entornos separados, protección de datos reales, revisión humana en acciones sensibles y trazabilidad para retomar el trabajo.",
  },
] as const;

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "uam",
    period: "Feb. 2025 – actualidad",
    organization: "Universidad del Atlántico Medio",
    role: "Profesor universitario",
    sector: "Educación superior · Tecnología y negocio",
    summary:
      "Diseño e impartición de docencia práctica en sistemas de información, negocio digital, marketing, datos e IA aplicada.",
    highlights: [
      "Traducción de conceptos técnicos (ERP, CRM, datos, IA) a criterio práctico para perfiles de negocio y comunicación.",
      "Creación de temarios, casos reales, rúbricas y herramientas interactivas de aula como Uni-Slides.",
    ],
    featured: true,
    type: "docencia",
  },
  {
    id: "independiente",
    period: "May. 2025 – actualidad",
    organization: "Actividad independiente",
    role: "Consultor de automatización, digitalización e IA aplicada",
    sector: "Consultoría tecnológica para pymes y proyectos propios",
    summary:
      "Acompañamiento funcional, diseño de procesos, herramientas internas, automatización documental y soluciones asistidas por IA.",
    highlights: [
      "Discovery funcional y arquitectura de circuitos administrativos para clientes (caso de ticketing anonimizado).",
      "Desarrollo asistido y validación de herramientas internas, webs ligeras y flujos agénticos controlados.",
    ],
    featured: true,
    type: "consultoria",
  },
  {
    id: "salan",
    period: "Ago. 2010 – actualidad",
    organization: "Salán Producciones",
    role: "Operaciones, producción y transformación digital",
    sector: "Producción musical y eventos · Empresa familiar",
    summary:
      "Evolución desde producción de eventos, proveedores y administración hasta liderar la digitalización, web, automatización documental y sistemas internos.",
    highlights: [
      "Modernización de la web corporativa, automatización de archivo de facturas y diseño del ERP interno Salán Control.",
      "Coordinación operativa real con recursos limitados, incluyendo producción y materiales en proyectos culturales como WOMEX 2026 Gran Canaria.",
    ],
    featured: true,
    type: "negocio",
  },
  {
    id: "cognitia",
    period: "Nov. 2024 – may. 2025",
    organization: "Cognitia Tech",
    role: "Consultor de transformación digital y soluciones tecnológicas",
    sector: "Consultoría TI · Power Platform e IA",
    summary:
      "Discovery con clientes, análisis de procesos, preventa, definición de requisitos funcionales e interlocución con desarrolladores.",
    highlights: [
      "Puente directo entre necesidades de negocio y equipos técnicos en soluciones con Microsoft Power Platform, automatización e IA aplicada.",
    ],
    featured: true,
    type: "consultoria",
  },
  {
    id: "caetano",
    period: "Nov. 2023 – oct. 2024",
    organization: "Caetano Fórmula Canarias",
    role: "Marketing Data Analyst & CRM Lead",
    sector: "Automoción · Datos y CRM",
    summary:
      "Gestión de Zoho CRM, atribución, campañas en Meta Ads y Google Ads, CRO, dashboards y alineación entre marketing y ventas.",
    highlights: [
      "Mejora de trazabilidad comercial y análisis del embudo desde la captación hasta el seguimiento en concesionario.",
    ],
    featured: true,
    type: "negocio",
  },
  {
    id: "squaads",
    period: "May. – ago. 2023",
    organization: "SQUAADS",
    role: "Digital Product Manager",
    sector: "Desarrollo de software y producto digital",
    summary:
      "Interlocución cliente-desarrollo, visión de producto, requisitos funcionales, centralización de canales y arquitectura funcional de datos.",
    highlights: [
      "Traducción de objetivos comerciales en especificaciones comprensibles para ingeniería y paneles de control.",
    ],
    featured: true,
    type: "consultoria",
  },
  {
    id: "kraken",
    period: "Jun. 2020 – nov. 2022",
    organization: "Kraken Digital Asset Exchange",
    role: "Client Engagement & Customer Success",
    sector: "Fintech internacional · Remoto",
    summary:
      "Operaciones y acompañamiento a clientes en entorno regulado remoto: onboarding complejo, KYC/AML, Zendesk, SLA y coordinación con ingeniería en Jira.",
    highlights: [
      "Experiencia diaria en comunicación escrita precisa, reporte estructurado de incidencias, mejora de UX y trabajo distribuido internacional.",
    ],
    featured: true,
    type: "negocio",
  },
  {
    id: "domingo-alonso",
    period: "May. 2017 – jun. 2019",
    organization: "Domingo Alonso Group · Ducati Canarias",
    role: "Marketing Manager",
    sector: "Automoción y retail",
    summary:
      "Gestión de marca, presupuesto, coordinación con agencia y concesionario, publicidad, e-commerce, SEO, WordPress, analítica y logística de presentaciones.",
    highlights: [
      "Visión integral de negocio entre marca, inventario, canal digital y experiencia presencial.",
    ],
    featured: false,
    type: "negocio",
  },
  {
    id: "oportunidades-22grados",
    period: "Jun. 2019 – jun. 2020",
    organization: "22grados y Oportunidades Canarias",
    role: "Lead Generation / Sales Manager & Account Executive",
    sector: "Agencias de marketing y negocio digital",
    summary:
      "Prospección, inbound, implantación de HubSpot, SEM/programática y gestión de cuentas digitales para grandes anunciantes en cartera de agencia.",
    highlights: [
      "Trabajo en estrategias digitales para carteras de agencia con marcas de gran consumo, retail e instituciones de Canarias.",
    ],
    featured: false,
    type: "negocio",
  },
  {
    id: "etapas-iniciales",
    period: "2014 – may. 2017",
    organization: "Doble Diez TV · Zingular · Massimo Dutti · Creatibee",
    role: "Producción, cuentas, ventas y emprendimiento",
    sector: "Comunicación, televisión y retail",
    summary:
      "Base temprana en coordinación en directo (TV Canaria), gestión de cuentas en agencia (Zingular), atención al cliente en retail y proyecto cooperativo universitario (Creatibee).",
    highlights: [
      "Escuela práctica en trato directo con personas, cumplimiento de tiempos reales y resolución de imprevistos.",
    ],
    featured: false,
    type: "negocio",
  },
];

export const TEACHING_AREAS = [
  "Gestión de sistemas de información empresarial (ERP, CRM y digitalización)",
  "Negocios digitales y modelos de transformación empresarial",
  "Big Data y Open Data (metodologías de análisis y casos)",
  "Tecnologías de la comunicación e información e IA aplicada",
  "Marketing y Marketing Digital (captación, analítica y posicionamiento)",
  "Nuevos dispositivos, apps móviles y creación asistida de soluciones",
] as const;

export const EDUCATION_AND_LANGUAGES = {
  education: [
    "Programa Generación Digital Pymes para equipos directivos — EADIC (2025–2026)",
    "Máster Universitario en Formación del Profesorado — Universidad Isabel I (2024–2025)",
    "Formación avanzada en posicionamiento web (SEO) — Webpositer Academy (2020–2021)",
    "Grado en Publicidad y Relaciones Públicas — Universidad de Cádiz",
    "Formación continua en Scrum, metodologías ágiles y preparación en Microsoft Power Platform",
  ],
  languages: [
    "Español · Nativo",
    "Francés · Bilingüe / nativo (declarado en perfil)",
    "Gallego · Competencia profesional",
    "Inglés · B1 acreditado por Cambridge (uso operativo en entorno remoto internacional)",
  ],
} as const;

export const RECOMMENDATIONS_SUMMARY: RecommendationSummary[] = [
  {
    id: "yunior",
    author: "Yunior González Santana",
    context: "Fundador de SQUAADS · Supervisor directo",
    date: "Oct. 2023",
    summary:
      "Destaca la visión comercial y estratégica complementaria al equipo técnico, junto con el compromiso, la iniciativa y la capacidad de comunicación en varios idiomas.",
  },
  {
    id: "luis-alvarez",
    author: "Luis Álvarez Calvo",
    context: "Compañero profesional",
    date: "Ene. 2021",
    summary:
      "Subraya la curiosidad, el pensamiento crítico, la capacidad de investigación, el trabajo bajo presión y la aportación constante para mejorar al equipo.",
  },
  {
    id: "manuel-cuenca",
    author: "Manuel Cuenca Garcia-Courtoy",
    context: "Compañero profesional",
    date: "Nov. 2020",
    summary:
      "Resalta el interés genuino por mantenerse actualizado, la disposición a ayudar a los demás y la participación activa en proyectos.",
  },
  {
    id: "luis-carvajal",
    author: "Luis Carvajal Mateo",
    context: "Compañero profesional",
    date: "Nov. 2020",
    summary:
      "Pone en valor la preparación, la implicación, la facilidad para colaborar y el buen ambiente de trabajo.",
  },
  {
    id: "israel-ramos",
    author: "Israel Ramos Segura",
    context: "Compañero en comunicación y marketing",
    date: "Oct. 2020",
    summary:
      "Destaca la profesionalidad en comunicación y marketing, la cercanía en el trato, el entusiasmo y la proactividad.",
  },
];

export const TECH_ECOSYSTEM: TechGroup[] = [
  {
    id: "ia-agentes",
    category: "IA aplicada y agentes",
    usageLevel: "Uso directo habitual",
    items: [
      "OpenAI / ChatGPT / Codex",
      "Claude / Claude Code",
      "Gemini",
      "OpenClaw",
      "Skills y protocolos MCP",
      "Ingeniería de contexto y harness engineering",
    ],
  },
  {
    id: "automatizacion",
    category: "Automatización e integraciones",
    usageLevel: "Uso directo habitual",
    items: [
      "Google Workspace y Apps Script",
      "Power Platform / Power Automate",
      "n8n",
      "APIs REST, webhooks y OAuth",
      "OCR / Document AI y Vision AI",
    ],
  },
  {
    id: "crm-datos",
    category: "CRM, marketing y análisis",
    usageLevel: "Uso directo habitual",
    items: [
      "Zoho CRM y HubSpot",
      "Meta Ads y Google Ads",
      "Google Analytics y Search Console",
      "Dashboards, CRO y SEO",
      "Excel / Sheets y WordPress",
    ],
  },
  {
    id: "operaciones",
    category: "Operaciones, producto y coordinación",
    usageLevel: "Uso directo habitual",
    items: [
      "Análisis funcional y requisitos",
      "Jira, Zendesk, Trello y Slack",
      "Scrum / Kanban",
      "Criterios de aceptación y documentación",
    ],
  },
  {
    id: "desarrollo-asistido",
    category: "Desarrollo asistido y despliegue",
    usageLevel: "Diseño, operación y desarrollo asistido",
    items: [
      "GitHub y Git",
      "Vercel, Supabase, Cloudflare y VPS",
      "Next.js, React, TypeScript y Tailwind",
      "Node.js, Python, FastAPI, PostgreSQL y SQLite",
      "Playwright y prototipos de voz (Vapi / Retell)",
    ],
  },
];
