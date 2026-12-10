/**
 * ✏️  EDIT ONLY THIS FILE to personalize your portfolio.
 * Everything you see on the page comes from here, in English and Spanish.
 */

export type Lang = "en" | "es";

export interface Project {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  note?: string; // optional small caption on the card
  accent: string; // card accent color
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  typedLines: string[];
  about: string[];
  available: string;
}

export interface UI {
  nav: { home: string; about: string; projects: string; skills: string; contact: string };
  greeting: string;
  viewProjects: string;
  contactMe: string;
  aboutTitle: string;
  education: string;
  location: string;
  projectsTitle: string;
  code: string;
  demo: string;
  skillsTitle: string;
  contactTitle: string;
  contactBefore: string;
  contactGradient: string;
  contactAfter: string;
  contactText: string;
  copied: string;
  formName: string;
  formEmail: string;
  formMessage: string;
  formSend: string;
  formSending: string;
  formSuccess: string;
  formError: string;
  formOr: string;
  footer: string;
  langLabel: string;
}

export interface Content {
  ui: UI;
  profile: Profile;
  projects: Project[];
  skills: { group: string; items: string[] }[];
  education: { degree: string; school: string; period: string };
}

/* ───────────── Contact form ─────────────
 * The form posts to the serverless function in api/contact.js (deployed on Vercel).
 * Leave it empty to make the form open the visitor's email app instead. */
export const formEndpoint = "/api/contact";

/* ───────────── Data shared by both languages (edit once) ───────────── */

const shared = {
  name: "Your Name",
  email: "daniela.adelantado@gmail.com",
  school: "Universidad Autónoma de Coahuila",
  period: "2022 — 2026",
};

// Same order as the projects in each language below.
const projectMeta = [
  {
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    demo: "https://carrier-directory-demo.vercel.app/",
    accent: "#9882B9",
  },
  {
    stack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "SVG"],
    demo: "https://www.klammer.com.mx/",
    accent: "#c75b8a",
  },
];

const skillItems = [
  ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "AJAX", "SVG", "Flutter / Dart"],
  ["Node.js", "PHP", "Java", "C#", "MySQL", "PostgreSQL", "Supabase", "Qlik Sense"],
  ["GitHub", "Vite", "Vercel", "VS Code", "Apache NetBeans"],
];

/* ───────────── English ───────────── */

const en: Content = {
  ui: {
    nav: { home: "Home", about: "About", projects: "Projects", skills: "Skills", contact: "Contact" },
    greeting: "Hi, I'm",
    viewProjects: "View projects",
    contactMe: "Contact me",
    aboutTitle: "About me",
    education: "Education",
    location: "Location",
    projectsTitle: "Projects",
    code: "Code ↗",
    demo: "Demo ↗",
    skillsTitle: "Skills",
    contactTitle: "Contact",
    contactBefore: "Let's build something ",
    contactGradient: "together",
    contactAfter: ".",
    contactText: "I'm looking for my first professional opportunity. Reach out, I'd love to chat.",
    copied: "Email copied! ✓",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send message",
    formSending: "Sending…",
    formSuccess: "Thanks! Your message was sent. I'll get back to you soon.",
    formError: "Something went wrong. Please try again or email me directly.",
    formOr: "Or reach me directly",
    footer: "Built with React + TypeScript",
    langLabel: "Language",
  },
  profile: {
    name: shared.name,
    role: "Software Developer",
    location: "Coahuila, Mexico",
    email: shared.email,
    typedLines: [
      "I build interfaces that feel alive.",
      "Clean, typed, tested code.",
      "I learn fast. I ship with quality.",
    ],
    about: [
      "I'm a recent Administrative Computer Systems graduate and software developer who blends technical rigor with an eye for visual detail. I love turning ideas into products that work well and look even better.",
      "My projects have taught me to design architecture, write maintainable code, and solve real problems from start to finish. I'm looking for my first professional opportunity to keep growing on a team that values quality.",
    ],
    available: "Open to new opportunities",
  },
  projects: [
    {
      ...projectMeta[0],
      title: "Carrier Directory",
      tagline: "Internal platform to manage and rate logistics carriers",
      description:
        "Web app built during my internship at a logistics company to manage and evaluate land, air and sea transport carriers. It centralizes the provider catalog, lets the team search, compare and rate carriers, and controls who can see or edit each piece of data.",
      highlights: [
        "Role-based access (admin and viewer) enforced with PostgreSQL Row Level Security",
        "Advanced search and filters by transport mode, region, contact channel and HAZMAT",
        "Side-by-side comparison of up to 3 providers and an interactive map",
        "Rating system (1-10 across six criteria) with history and automatic averages",
        "CSV export and cloud sync with a local fallback",
      ],
      note: "Internal company tool. Source code and real data are private.",
    },
    {
      ...projectMeta[1],
      title: "Klammer Website",
      tagline: "Neo-brutalist static site inspired by retro terminals",
      description:
        "Static multi-page website for Klammer, a consultancy focused on Business Intelligence, process automation and data-driven decision-making. It presents the company's services, training programs and value proposition through a neo-brutalist look inspired by retro operating systems and terminals.",
      highlights: [
        "Neo-brutalist design language inspired by retro OS windows and terminals",
        "Custom brand color palette applied consistently across every page",
        "Structured multi-page layouts for services, training and value proposition",
        "Fast, lightweight static pages with responsive Tailwind CSS styling and custom SVG graphics",
      ],
    },
  ],
  skills: [
    { group: "Frontend", items: skillItems[0] },
    { group: "Backend & Data", items: skillItems[1] },
    { group: "Tools", items: skillItems[2] },
  ],
  education: {
    degree: "Bachelor's Degree in Administrative Computer Systems",
    school: shared.school,
    period: shared.period,
  },
};

/* ───────────── Español ───────────── */

const es: Content = {
  ui: {
    nav: { home: "Inicio", about: "Sobre mí", projects: "Proyectos", skills: "Skills", contact: "Contacto" },
    greeting: "Hola, soy",
    viewProjects: "Ver proyectos",
    contactMe: "Contáctame",
    aboutTitle: "Sobre mí",
    education: "Educación",
    location: "Ubicación",
    projectsTitle: "Proyectos",
    code: "Código ↗",
    demo: "Demo ↗",
    skillsTitle: "Skills",
    contactTitle: "Contacto",
    contactBefore: "¿Construimos algo ",
    contactGradient: "juntos",
    contactAfter: "?",
    contactText: "Estoy buscando mi primera oportunidad profesional. Escríbeme, con gusto platicamos.",
    copied: "¡Correo copiado! ✓",
    formName: "Nombre",
    formEmail: "Correo",
    formMessage: "Mensaje",
    formSend: "Enviar mensaje",
    formSending: "Enviando…",
    formSuccess: "¡Gracias! Tu mensaje fue enviado. Te responderé pronto.",
    formError: "Algo salió mal. Inténtalo de nuevo o escríbeme directamente por correo.",
    formOr: "O contáctame directamente",
    footer: "Hecho con React + TypeScript",
    langLabel: "Idioma",
  },
  profile: {
    name: shared.name,
    role: "Desarrolladora de Software",
    location: "Coahuila, México",
    email: shared.email,
    typedLines: [
      "Construyo interfaces que se sienten vivas.",
      "Código limpio, tipado y probado.",
      "Aprendo rápido. Entrego con calidad.",
    ],
    about: [
      "Soy egresada de Sistemas Computacionales Administrativos y desarrolladora de software, con una mezcla de rigor técnico y ojo para el detalle visual. Me gusta convertir ideas en productos que funcionan bien y se ven mejor.",
      "Mis proyectos me han enseñado a diseñar arquitectura, escribir código mantenible y resolver problemas reales de principio a fin. Busco mi primera oportunidad profesional para seguir creciendo en un equipo que valore la calidad.",
    ],
    available: "Disponible para nuevas oportunidades",
  },
  projects: [
    {
      ...projectMeta[0],
      title: "Directorio de Carriers",
      tagline: "Plataforma interna para gestionar y evaluar carriers logísticos",
      description:
        "Aplicación web desarrollada durante mis prácticas en una empresa de logística para gestionar y evaluar transportistas terrestres, aéreos y marítimos. Centraliza el catálogo de proveedores, permite buscar, comparar y calificar carriers, y controla quién puede ver o editar cada dato.",
      highlights: [
        "Acceso por roles (administrador y visor) con Row Level Security de PostgreSQL",
        "Búsqueda y filtros avanzados por modo de transporte, región, canal de contacto y HAZMAT",
        "Comparador lado a lado de hasta 3 proveedores y mapa interactivo",
        "Sistema de evaluaciones (1-10 en seis criterios) con historial y promedios automáticos",
        "Exportación a CSV y sincronización en la nube con respaldo local",
      ],
      note: "Herramienta interna de la empresa. El código y los datos reales son privados.",
    },
    {
      ...projectMeta[1],
      title: "Sitio web de Klammer",
      tagline: "Sitio estático neo-brutalista inspirado en terminales retro",
      description:
        "Sitio web estático de varias páginas para Klammer, una consultora enfocada en Business Intelligence, automatización de procesos y toma de decisiones basada en datos. Presenta los servicios, programas de capacitación y propuesta de valor con un estilo neo-brutalista inspirado en sistemas operativos y terminales retro.",
      highlights: [
        "Lenguaje de diseño neo-brutalista inspirado en ventanas y terminales retro",
        "Paleta de colores de marca aplicada de forma consistente en todas las páginas",
        "Páginas estructuradas para servicios, capacitación y propuesta de valor",
        "Páginas estáticas rápidas y ligeras, con Tailwind CSS responsivo y gráficos SVG propios",
      ],
    },
  ],
  skills: [
    { group: "Frontend", items: skillItems[0] },
    { group: "Backend y datos", items: skillItems[1] },
    { group: "Herramientas", items: skillItems[2] },
  ],
  education: {
    degree: "Licenciatura en Sistemas Computacionales Administrativos",
    school: shared.school,
    period: shared.period,
  },
};

export const content: Record<Lang, Content> = { en, es };