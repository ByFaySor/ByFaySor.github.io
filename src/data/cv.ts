import type { Lang } from '../i18n/ui';

/** Texto disponible en ambos idiomas del sitio. */
export interface I18nText {
  es: string;
  en: string;
}

export interface Profile {
  name: string;
  alias: string;
  title: I18nText;
  location: I18nText;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  website: string;
  photo: string;
  headline: I18nText;
  about: I18nText;
  quote: I18nText;
  quoteAuthor: string;
}

export interface Experience {
  id: string;
  role: I18nText;
  org: string;
  orgUrl?: string;
  location: I18nText;
  period: I18nText;
  /** Fecha de inicio en formato YYYY o YYYY-MM (solo para ordenar). */
  startDate: string;
  /** Fecha de fin en formato YYYY o YYYY-MM. Omitir si sigue vigente. */
  endDate?: string;
  current?: boolean;
  /** Relación laboral; se muestra como etiqueta cuando está definida. */
  employmentType?: I18nText;
  /** Marca roles compaginados con otro empleo. */
  concurrent?: boolean;
  /** Contexto breve de la empresa (sector, país). */
  companyContext?: I18nText;
  /** Aclaración opcional sobre el solapamiento con otro rol. */
  overlapNote?: I18nText;
  summary: I18nText;
  highlights: I18nText[];
  stack: string[];
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: I18nText;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  year: string;
  description: I18nText;
  stack: string[];
  url?: string;
  images?: ProjectImage[];
  featured?: boolean;
  /** Se muestra solo al desplegar «Ver más proyectos». */
  secondary?: boolean;
}

export interface SkillGroup {
  id: string;
  icon: string;
  title: I18nText;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: I18nText;
  institution: string;
  institutionUrl?: string;
  period: string;
  location: I18nText;
}

export interface Certification {
  id: string;
  name: I18nText;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export interface Recommendation {
  name: string;
  role: I18nText;
  url: string;
  text: I18nText;
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'facebook' | 'globe';
  label: string;
  url: string;
}

/* ------------------------------------------------------------------ */
/* Perfil                                                              */
/* ------------------------------------------------------------------ */

export const profile: Profile = {
  name: 'Adrian Romero',
  alias: 'FaySor',
  title: {
    es: 'Ingeniero de software, desarrollador full stack',
    en: 'Software Engineer, Full Stack Developer',
  },
  location: {
    es: 'Maturín, Estado Monagas, Venezuela',
    en: 'Maturín, Monagas State, Venezuela',
  },
  email: 'faysorx3@gmail.com',
  phoneDisplay: '+58 412 085 1635',
  phoneHref: '+584120851635',
  website: 'https://faysor.com',
  photo: '/img/I/IFoto.jpg',
  headline: {
    es: 'Ingeniero de backend senior y desarrollador full stack con más de 9 años de experiencia.',
    en: 'Senior Backend Engineer and Full Stack Developer with 9+ years of experience.',
  },
  about: {
    es: 'Soy desarrollador Full Stack con más de 9 años de experiencia transformando ideas complejas en productos de software reales, mantenibles y escalables. Comencé coordinando proyectos tecnológicos para el sector público venezolano y desde entonces he cubierto el ciclo completo: backend, frontend, apps móviles y de escritorio, bases de datos, infraestructura y despliegue. Mi especialidad está en el <strong>backend</strong> y en el diseño de <strong>arquitecturas limpias</strong> (hexagonal y clean architecture), con Node.js, TypeScript, Laravel y PHP, aunque me desenvuelvo con total comodidad en el frontend moderno con Vue, React, Next.js y Quasar, y en móvil con Flutter. He trabajado en salud, emergencias, gobierno, turismo, eventos, comercio mayorista, logística y transporte, automotriz y retail, en Venezuela, Chile y proyectos con operación en Estados Unidos, liderando desde la definición técnica hasta el despliegue en producción sobre AWS y Azure con Docker y CI/CD, y acompañando equipos de desarrollo. También fundé FaySor, mi estudio personal de productos, integraciones y automatizaciones. Me apasiona la curiosidad, el código limpio, la automatización de procesos y el uso de agentes de IA para potenciar el desarrollo.',
    en: "I'm a Full Stack Developer with 9+ years of experience turning complex ideas into real, maintainable and scalable software products. I started out coordinating technology projects for the Venezuelan public sector, and since then I've covered the full cycle: backend, frontend, mobile and desktop apps, databases, infrastructure and deployment. My specialty is the <strong>backend</strong> and designing <strong>clean architectures</strong> (hexagonal and clean architecture) with Node.js, TypeScript, Laravel and PHP, while I'm fully comfortable in modern frontends with Vue, React, Next.js and Quasar, and in mobile with Flutter. I've worked in healthcare, emergency response, government, tourism, events, wholesale commerce, logistics and transport, automotive and retail, in Venezuela, Chile and projects operating in the United States, leading from technical definition to production deployment on AWS and Azure with Docker and CI/CD, and mentoring development teams. I also founded FaySor, my personal studio for products, integrations and automation. I'm driven by curiosity, clean code, process automation and using AI agents to boost development.",
  },
  quote: {
    es: 'No tengo talento especial alguno, tan solo soy apasionadamente curioso.',
    en: 'I have no special talent. I am only passionately curious.',
  },
  quoteAuthor: 'Albert Einstein',
};

/* ------------------------------------------------------------------ */
/* Experiencia                                                         */
/* ------------------------------------------------------------------ */

/**
 * `employmentType`, `concurrent`, `companyContext` y `overlapNote` son
 * opcionales. En roles solapados conviene declarar el tipo de relación
 * (por ejemplo, «Contrato» o «Part-time») para que no parezca doble empleo.
 */
export const experience: Experience[] = [
  {
    id: 'servisan',
    role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
    org: 'Servisan',
    location: { es: 'Remoto', en: 'Remote' },
    period: { es: 'oct 2024 — nov 2026', en: 'Oct 2024 — Nov 2026' },
    startDate: '2024-10',
    endDate: '2026-11',
    concurrent: true,
    employmentType: { es: 'Contrato', en: 'Contract' },
    companyContext: {
      es: 'Logística y transporte de materiales · Florida, EE. UU.',
      en: 'Materials logistics and transport · Florida, USA',
    },
    overlapNote: {
      es: 'Compaginado con Wingsoft entre oct 2024 y sep 2026.',
      en: 'Held alongside Wingsoft from Oct 2024 to Sep 2026.',
    },
    summary: {
      es: 'Desarrollo full stack de una plataforma de gestión logística y transporte de materiales, con backend REST en Node.js y TypeScript, frontend en Next.js y app móvil en Flutter publicada en Android e iOS.',
      en: 'Full stack development of a logistics and material-transport management platform, with a Node.js and TypeScript REST backend, a Next.js frontend and a Flutter mobile app published on Android and iOS.',
    },
    highlights: [
      {
        es: 'Lideré el backend REST (Node.js, TypeScript, Express, Prisma y MySQL) y definí la arquitectura, los estándares de código y el pipeline CI/CD de un equipo de 6+ desarrolladores.',
        en: 'Led the REST backend (Node.js, TypeScript, Express, Prisma and MySQL) and defined the architecture, coding standards and CI/CD pipeline for a team of 6+ developers.',
      },
      {
        es: 'Implementé autenticación multi-rol con JWT, aislamiento de datos por división y revocación de sesiones en tiempo real con Socket.io.',
        en: 'Implemented multi-role JWT authentication, data isolation by division and real-time session revocation with Socket.io.',
      },
      {
        es: 'Construí el frontend en <strong>Next.js</strong> y la app móvil en <strong>Flutter</strong> publicada en Android e iOS, con control de versión para forzar actualizaciones del cliente.',
        en: 'Built the <strong>Next.js</strong> frontend and the <strong>Flutter</strong> mobile app published on Android and iOS, with version control to force client updates.',
      },
      {
        es: 'Automaticé la operación con cron jobs y push, integré AWS S3, Twilio, SendGrid y Google Maps, y añadí tests de integración contra MySQL real.',
        en: 'Automated operations with cron jobs and push notifications, integrated AWS S3, Twilio, SendGrid and Google Maps, and added integration tests against a real MySQL database.',
      },
    ],
    stack: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'MySQL', 'Next.js', 'Flutter', 'Socket.IO', 'AWS S3', 'Twilio', 'SendGrid', 'Firebase', 'Google Maps', 'Jest', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'wingsoft',
    role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
    org: 'Wingsoft',
    orgUrl: 'https://www.wingsoft.com/',
    location: { es: 'Santiago, Chile (remoto)', en: 'Santiago, Chile (remote)' },
    period: { es: 'sep 2020 — sep 2026', en: 'Sep 2020 — Sep 2026' },
    startDate: '2020-09',
    endDate: '2026-09',
    employmentType: { es: 'Full-time', en: 'Full-time' },
    companyContext: {
      es: 'Software factory y consultoría cloud · Santiago, Chile',
      en: 'Software factory and cloud consulting · Santiago, Chile',
    },
    summary: {
      es: 'Desarrollé productos de software a medida y brindé consultoría cloud para empresas de distintos sectores. Fui responsable del diseño técnico, la implementación y el despliegue de plataformas de alta concurrencia.',
      en: 'Developed custom software products and provided cloud consulting for companies across several industries. Was responsible for the technical design, implementation and deployment of high-concurrency platforms.',
    },
    highlights: [
      {
        es: 'Lideré el backend de <strong>Plataforma de Eventos en Vivo</strong> (auditorios, networking y videollamadas), con aprovisionamiento automático de infraestructura por evento.',
        en: 'Led the backend of <strong>Plataforma de Eventos en Vivo</strong> (auditoriums, networking and video calls), with automatic per-event infrastructure provisioning.',
      },
      {
        es: 'Construí el back-office y las apps móviles y de escritorio del sistema de accesos y cobros de <strong>Mercado Mayorista</strong>, bajo arquitectura hexagonal y clean architecture.',
        en: 'Built the back-office plus mobile and desktop apps for <strong>Mercado Mayorista</strong>\u2019s access-control and billing system, using hexagonal and clean architecture.',
      },
      {
        es: 'Desarrollé una <strong>API de leads</strong> para la compra de vehículos (Express, Sequelize, MVC y webhooks) y soluciones en tiempo real con Socket.IO y caché Redis.',
        en: 'Built a <strong>contact-lead API</strong> for vehicle purchases (Express, Sequelize, MVC and webhooks) plus real-time solutions with Socket.IO and Redis caching.',
      },
      {
        es: 'Integré despliegues en AWS, Azure y Laravel Forge, e incorporé agentes de IA al flujo de desarrollo para acelerar entregas.',
        en: 'Integrated deployments on AWS, Azure and Laravel Forge, and introduced AI agents into the development workflow to speed up delivery.',
      },
    ],
    stack: ['Laravel', 'Node.js', 'Express', 'Sequelize', 'Vue', 'Quasar', 'PostgreSQL', 'MongoDB', 'Redis', 'Socket.IO', 'AWS', 'Azure', 'Docker'],
  },
  {
    id: 'smartcode',
    role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
    org: 'SMARTCODE-KEIRON',
    location: { es: 'Chile', en: 'Chile' },
    period: { es: '2019 — 2020', en: '2019 — 2020' },
    startDate: '2019',
    endDate: '2020',
    companyContext: {
      es: 'Software para el sector público chileno',
      en: 'Software for the Chilean public sector',
    },
    summary: {
      es: 'Desarrollo de sistemas para los sectores de salud, emergencias y turismo, en su mayoría para el sector público chileno.',
      en: 'Built systems for the healthcare, emergency and tourism sectors, mostly for the Chilean public sector.',
    },
    highlights: [
      {
        es: 'Desarrollé <strong>SALTALA</strong>, un sistema de gestión de filas para mejorar el acceso a la salud y eliminar las esperas presenciales.',
        en: 'Developed <strong>SALTALA</strong>, a queue-management system that improves healthcare access and removes in-person waiting.',
      },
      {
        es: 'Implementé <strong>FIBE</strong> (Ficha Básica de Emergencia), recopilando información de afectados para agilizar la entrega de beneficios estatales.',
        en: 'Implemented <strong>FIBE</strong> (Emergency Basic Record), collecting data from affected citizens to speed up state benefit delivery.',
      },
      {
        es: 'Construí el <strong>Canal Digital Turístico</strong>: widget y panel de administración para la integración de la oferta turística chilena.',
        en: 'Built the <strong>Tourism Digital Channel</strong>: a widget and admin panel integrating Chile\u2019s tourism offering.',
      },
    ],
    stack: ['Express', 'Sequelize', 'Laravel', 'React', 'MySQL', 'PostgreSQL', 'Oracle'],
  },
  {
    id: 'dtic',
    role: { es: 'Coordinador de Proyectos', en: 'Project Coordinator' },
    org: 'Dirección de Ciencia, Tecnología e Innovación — Estado Monagas',
    location: { es: 'Maturín, Venezuela', en: 'Maturín, Venezuela' },
    period: { es: 'jun 2017 — ago 2021', en: 'Jun 2017 — Aug 2021' },
    startDate: '2017-06',
    endDate: '2021-08',
    companyContext: {
      es: 'Sector público · Maturín, Venezuela',
      en: 'Public sector · Maturín, Venezuela',
    },
    summary: {
      es: 'Coordinación de proyectos tecnológicos para la Gobernación del Estado Monagas, desde el levantamiento de requerimientos hasta la puesta en producción.',
      en: 'Coordinated technology projects for the Monagas State Governor\u2019s Office, from requirements gathering to production.',
    },
    highlights: [
      {
        es: 'Lideré el <strong>SIGA-CEM</strong>, sistema integral de administración de la Gobernación del Estado Monagas.',
        en: 'Led <strong>SIGA-CEM</strong>, the comprehensive administration system of the Monagas State Governor\u2019s Office.',
      },
      {
        es: 'Gestioné equipos de desarrollo, priorización de requerimientos y relación con las áreas usuarias.',
        en: 'Managed development teams, requirements prioritization and stakeholder relationships.',
      },
    ],
    stack: ['PHP', 'Phalcon', 'PostgreSQL', 'jQuery', 'Materialize'],
  },
];

/**
 * Trabajo independiente. Se muestra en un bloque aparte para no mezclarlo
 * con el timeline de empleo y evitar lecturas de solapamiento laboral.
 */
export const independentExperience: Experience[] = [
  {
    id: 'faysor',
    role: { es: 'Fundador, desarrollo de productos', en: 'Founder, Product Development' },
    org: 'FaySor',
    orgUrl: 'https://faysor.com',
    location: { es: 'Maturín, Venezuela', en: 'Maturín, Venezuela' },
    period: { es: 'ene 2020 — presente', en: 'Jan 2020 — Present' },
    startDate: '2020-01',
    current: true,
    employmentType: { es: 'Independiente', en: 'Independent' },
    companyContext: {
      es: 'Productos, integraciones y automatización',
      en: 'Products, integrations and automation',
    },
    summary: {
      es: 'Marca y estudio personal desde el que diseño, desarrollo y mantengo productos web, integraciones, sitios para clientes, automatizaciones y soluciones de IA.',
      en: 'My personal brand and studio, where I design, build and maintain web products, integrations, client websites, automation and AI solutions.',
    },
    highlights: [
      {
        es: 'Integré <strong>Walmart</strong> en el backoffice de gestión y control de productos de BL Trading, que ya operaba con Mercado Libre (sep–oct 2024).',
        en: 'Integrated <strong>Walmart</strong> into BL Trading\u2019s product management and control backoffice, which already ran on Mercado Libre (Sep–Oct 2024).',
      },
      {
        es: 'Desarrollé un <strong>chat de IA para un evento presencial en Chile</strong> con OpenAI, Whisper y ElevenLabs (sep 2023).',
        en: 'Built an <strong>AI chat for an in-person event in Chile</strong> with OpenAI, Whisper and ElevenLabs (Sep 2023).',
      },
      {
        es: 'Diseñé y desarrollé el <strong>Blog FaySor</strong> y el sitio de creaciones propias, con enfoque en rendimiento y SEO.',
        en: 'Designed and built the <strong>FaySor Blog</strong> and the personal creations site, focused on performance and SEO.',
      },
      {
        es: 'Creé aplicaciones web y de escritorio para clientes y automaticé procesos con bots de monitoreo.',
        en: 'Created web and desktop applications for clients and automated processes with monitoring bots.',
      },
    ],
    stack: ['PHP', 'JavaScript', 'Python', 'Node.js', 'OpenAI', 'Whisper', 'ElevenLabs', 'HTML', 'CSS', 'Automatización'],
  },
];

/* ------------------------------------------------------------------ */
/* Proyectos                                                           */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    id: 'servisan-api',
    name: 'Gestión de transporte y logística (multi-división, multi-rol)',
    client: 'Servisan',
    year: 'oct 2024 — nov 2026',
    featured: true,
    description: {
      es: 'Una plataforma de gestión logística y transporte de materiales (arena y grava) con operación en Florida. Administra órdenes de transporte, rutas, conductores, plantas de trabajo, materiales y divisiones, con aislamiento de datos por división y roles. Incluye frontend en Next.js y app móvil en Flutter publicada en Android e iOS, notificaciones en tiempo real, tareas cron e integraciones con AWS S3, Twilio, SendGrid, Firebase y Google Maps.',
      en: 'A logistics and materials transport management platform (sand and gravel) operating in Florida. It manages transport orders, routes, drivers, work plants, materials and transport divisions, with data isolation by division and role. It includes a Next.js frontend and a Flutter mobile app published on Android and iOS, real-time notifications, cron jobs and integrations with AWS S3, Twilio, SendGrid, Firebase and Google Maps.',
    },
    stack: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'MySQL', 'Next.js', 'Flutter', 'Socket.IO', 'AWS S3', 'Firebase', 'Jest', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'mercado-mayorista',
    name: 'Mercado Mayorista',
    client: 'Wingsoft',
    year: '2022 — 2026',
    featured: true,
    description: {
      es: 'Sistema de back-office, apps móviles (Android y tablet) y aplicación de escritorio para Windows que gestionan los ingresos, accesos y cobros de Mercado Mayorista, el mercado mayorista más grande de Chile.',
      en: 'Back-office system, mobile apps (Android and tablet) and a Windows desktop application managing entries, access and billing for Mercado Mayorista, the largest wholesale market in Chile.',
    },
    stack: ['Node.js', 'Quasar', 'MongoDB', 'PostgreSQL', 'Redis', 'Socket.IO', 'Clean Architecture'],
  },
  {
    id: 'eventos-en-vivo',
    name: 'Plataforma de Eventos en Vivo',
    client: 'Wingsoft',
    year: '2021 — 2022',
    featured: true,
    description: {
      es: 'Plataforma de eventos online con salas de auditorio, networking, lobby, soporte y stands. Incluye chat y videollamadas privadas o grupales, y genera automáticamente el servidor y los recursos necesarios para cada evento.',
      en: 'Online events platform with auditorium rooms, networking, lobby, support and booths. It includes chat and private or group video calls, and automatically provisions the server and resources needed for each event.',
    },
    stack: ['Laravel', 'Vue', 'PostgreSQL', 'Socket.IO', 'AWS', 'Azure', 'Laravel Forge'],
  },
  {
    id: 'api-leads-automotriz',
    name: 'API de Leads — Concesionario de Vehículos',
    client: 'Wingsoft',
    year: 'sep 2021 — mar 2024',
    description: {
      es: 'API para la gestión de leads de contacto de clientes interesados en la compra de vehículos para una empresa del sector automotriz. Desarrollada con Express y Sequelize bajo el patrón MVC, con integración de clientes externos mediante webhooks.',
      en: 'API for managing contact leads from customers interested in purchasing vehicles for an automotive company. Built with Express and Sequelize using the MVC pattern, with external client integration via webhooks.',
    },
    stack: ['Node.js', 'Express', 'Sequelize', 'MVC', 'Webhooks'],
  },
  {
    id: 'integracion-walmart',
    name: 'Integración de Walmart',
    client: 'FaySor',
    year: 'Backoffice · sep 2024 — oct 2024',
    description: {
      es: 'Integración de Walmart dentro del sistema de gestión y control de productos de BL Trading que inicialmente contaba con la integración de Mercado Libre.',
      en: "Integration of Walmart into BL Trading’s product management and control system, which initially included integration with Mercado Libre.",
    },
    stack: ['Walmart', 'API REST', 'Integración de sistemas'],
  },
  {
    id: 'chat-ia-evento',
    name: 'Chat de IA para Evento Presencial',
    client: 'FaySor',
    year: 'Web · sep 2023',
    description: {
      es: 'Chat de IA desarrollado para un evento presencial en Chile, con integración de OpenAI para las respuestas, reconocimiento de voz con Whisper y síntesis de voz con ElevenLabs.',
      en: 'AI chat built for an in-person event in Chile, integrating OpenAI for responses, speech recognition with Whisper and voice synthesis with ElevenLabs.',
    },
    stack: ['OpenAI', 'Whisper', 'ElevenLabs', 'IA conversacional'],
  },
  {
    id: 'canal-digital-turistico',
    name: 'Canal Digital Turístico',
    client: 'SMARTCODE-KEIRON',
    year: '2020',
    secondary: true,
    url: 'https://chile.travel/',
    description: {
      es: 'Widget y panel de administración para integrar la oferta de actividades y servicios del Registro Nacional de Prestadores de Servicios Turísticos de Sernatur en múltiples plataformas.',
      en: 'Widget and admin panel integrating Sernatur\u2019s National Registry of Tourism Service Providers into multiple platforms.',
    },
    stack: ['Express', 'PostgreSQL', 'React'],
  },
  {
    id: 'fibe',
    name: 'FIBE — Ficha Básica de Emergencia',
    client: 'SMARTCODE-KEIRON',
    year: '2020',
    secondary: true,
    description: {
      es: 'Instrumento que recopila información de los afectados por emergencias para que el Estado pueda gestionar la entrega de beneficios según el nivel de afectación de cada familia.',
      en: 'Tool that collects information from people affected by emergencies so the State can manage benefit delivery based on each family\u2019s level of impact.',
    },
    stack: ['Laravel', 'Oracle XE 11', 'React'],
  },
  {
    id: 'saltala',
    name: 'SALTALA',
    client: 'SMARTCODE-KEIRON',
    year: '2019',
    secondary: true,
    description: {
      es: 'Sistema online de gestión de filas que mejora el acceso a la salud y elimina las esperas presenciales en los centros médicos.',
      en: 'Online queue-management system that improves healthcare access and eliminates in-person waiting at medical centers.',
    },
    stack: ['Express', 'Sequelize', 'MySQL', 'React'],
  },
  {
    id: 'siga-cem',
    name: 'SIGA-CEM',
    client: 'Gobernación del Estado Monagas',
    year: '2018 — 2019',
    url: 'https://sigagem.monagas.gob.ve/sigagem/common/login',
    description: {
      es: 'Sistema Integral de Administración de la Gobernación del Estado Monagas: una plataforma central para la gestión administrativa del estado.',
      en: 'Comprehensive Administration System for the Monagas State Governor\u2019s Office: a central platform for the state\u2019s administrative management.',
    },
    stack: ['PHP', 'Phalcon', 'Materialize', 'jQuery', 'PostgreSQL'],
    images: [
      {
        src: '/img/imagenes/sigagem.png',
        width: 1282,
        height: 851,
        alt: {
          es: 'Pantalla de inicio de sesión del sistema SIGA-GEM de la Gobernación del Estado Monagas.',
          en: "Sign-in screen of the SIGA-GEM system for the Monagas State Governor's Office.",
        },
      },
    ],
  },
  {
    id: 'blog-faysor',
    name: 'Blog FaySor',
    client: 'FaySor',
    year: 'Web',
    secondary: true,
    images: [
      {
        src: '/img/imagenes/blog-faysor-escritorio.png',
        width: 1505,
        height: 1566,
        alt: {
          es: 'Captura del Blog FaySor en escritorio',
          en: 'Screenshot of the FaySor Blog on desktop',
        },
      },
    ],
    description: {
      es: 'Blog y sitio personal con diseño adaptado a escritorio y móvil, enfocado en contenido y rendimiento.',
      en: 'Personal blog and site with desktop- and mobile-adapted design, focused on content and performance.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'creaciones-faysor',
    name: 'Creación FaySor',
    client: 'FaySor',
    year: 'Web',
    secondary: true,
    images: [
      {
        src: '/img/imagenes/creaciones-faysor.png',
        width: 1480,
        height: 1502,
        alt: {
          es: 'Captura del portafolio Creación FaySor',
          en: 'Screenshot of the FaySor Creations portfolio',
        },
      },
    ],
    description: {
      es: 'Portafolio de creaciones y aplicaciones web desarrolladas bajo la marca FaySor.',
      en: 'Portfolio of web creations and applications developed under the FaySor brand.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'iglesia-uncion-divina',
    name: 'Iglesia Unción Divina',
    client: 'FaySor',
    year: 'Web',
    secondary: true,
    images: [
      {
        src: '/img/imagenes/iglesia-uncion-divina.png',
        width: 1449,
        height: 1543,
        alt: {
          es: 'Captura del sitio web de la Iglesia Unción Divina',
          en: 'Screenshot of the Iglesia Unción Divina website',
        },
      },
    ],
    description: {
      es: 'Sitio web institucional desarrollado para una iglesia local, con diseño responsivo y accesible.',
      en: 'Institutional website built for a local church, with a responsive and accessible design.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
];

/* ------------------------------------------------------------------ */
/* Habilidades                                                         */
/* ------------------------------------------------------------------ */

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    icon: 'layout',
    title: { es: 'Frontend', en: 'Frontend' },
    items: ['JavaScript (ES6+)', 'TypeScript', 'Vue.js', 'React', 'Next.js', 'Quasar', 'Flutter', 'jQuery', 'HTML5', 'CSS3', 'Bootstrap', 'Materialize', 'Foundation'],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { es: 'Backend', en: 'Backend' },
    items: ['Node.js', 'Express', 'Koa', 'NestJS', 'Prisma', 'Zod', 'JWT', 'PHP', 'Laravel', 'CodeIgniter', 'Phalcon', 'Python', 'Django REST', '.NET Core', 'Socket.IO'],
  },
  {
    id: 'databases',
    icon: 'database',
    title: { es: 'Bases de datos', en: 'Databases' },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Oracle XE'],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    items: ['AWS', 'Azure', 'Laravel Forge', 'Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Sentry', 'Scripting', 'Automatización de procesos'],
  },
  {
    id: 'architecture',
    icon: 'layers',
    title: { es: 'Arquitectura & Metodología', en: 'Architecture & Methodology' },
    items: ['MVC', 'Arquitectura Hexagonal', 'Clean Architecture', 'SOLID', 'SCRUM', 'Testing unitario', 'Testing de integración', 'Agentes de IA'],
  },
  {
    id: 'security',
    icon: 'shield',
    title: { es: 'Seguridad web', en: 'Web Security' },
    items: ['OWASP', 'XSS', 'SQL Injection', 'Autenticación de usuarios'],
  },
];

/* ------------------------------------------------------------------ */
/* Educación y certificaciones                                         */
/* ------------------------------------------------------------------ */

export const education: EducationItem[] = [
  {
    id: 'ubv',
    degree: {
      es: 'T.S.U. en Informática para la Gestión Social',
      en: 'University Technician in IT for Social Management',
    },
    institution: 'Universidad Bolivariana de Venezuela (UBV)',
    institutionUrl: 'https://www.ubv.edu.ve/',
    period: '2014 — 2017',
    location: { es: 'Venezuela', en: 'Venezuela' },
  },
];

export const certifications: Certification[] = [
  {
    id: 'github-copilot',
    name: { es: 'Curso de GitHub Copilot', en: 'GitHub Copilot Course' },
    issuer: 'Platzi',
    date: '2025',
    credentialUrl:
      'https://platzi.com/p/FaySor/curso/11818-course/diploma/detalle/?trk=public_profile_certification-title',
  },
  {
    id: 'vue-unit-testing',
    name: { es: 'Curso de Unit Testing en Vue.js 3', en: 'Unit Testing in Vue.js 3 Course' },
    issuer: 'Platzi',
    date: '2025',
    credentialUrl:
      'https://platzi.com/p/FaySor/curso/3274-vue-unit-testing/diploma/detalle/?trk=public_profile_certification-title',
  },
];

/* ------------------------------------------------------------------ */
/* Recomendaciones                                                     */
/* ------------------------------------------------------------------ */

export const recommendations: Recommendation[] = [
  {
    name: 'Héctor Pérez',
    role: { es: 'Recomendación en LinkedIn', en: 'LinkedIn recommendation' },
    url: 'https://www.linkedin.com/in/hector-perez-56475ab5',
    text: {
      es: 'Demuestra un alto nivel de profesionalismo en todas sus tareas, destacándose por su sobresaliente competencia en lenguajes de programación tanto en el front-end como en el back-end. Posee un dominio avanzado de JavaScript y una profunda familiaridad con sus diversas librerías. Además, se mantiene siempre al día con las últimas tecnologías, mostrando una actitud proactiva. Sin duda, lo recomiendo ampliamente.',
      en: 'He shows a high level of professionalism in every task, standing out for his outstanding skills in programming languages on both the front-end and the back-end. He has advanced JavaScript mastery and deep familiarity with its many libraries. He also always keeps up to date with the latest technologies, showing a proactive attitude. I wholeheartedly recommend him.',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Redes y contacto                                                    */
/* ------------------------------------------------------------------ */

export const socials: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/adrian-romero-116a46189' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/ByFaySor' },
  { id: 'globe', label: 'faysor.com', url: 'https://faysor.com' },
];

/** Temas de conocimiento para el schema.org/Person (SEO + IA). */
export const knowsAbout: string[] = [
  'Full Stack Development',
  'Backend Engineering',
  'Clean Architecture',
  'Hexagonal Architecture',
  'PHP',
  'Laravel',
  'Node.js',
  'TypeScript',
  'Express',
  'Prisma',
  'Vue.js',
  'React',
  'Next.js',
  'Quasar',
  'Flutter',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Redis',
  'AWS',
  'Azure',
  'Docker',
  'CI/CD',
  'Artificial Intelligence Agents',
];

/** Helper tipado para leer un texto i18n con seguridad. */
export function pick(text: I18nText, lang: Lang): string {
  return text[lang] ?? text.es;
}

/** Convierte YYYY o YYYY-MM en un entero comparable (YYYYMM). */
function monthKey(value: string, fallbackMonth: number): number {
  const [year, month] = value.split('-');
  return Number(year) * 100 + Number(month ?? fallbackMonth);
}

/**
 * Ordena la experiencia de más reciente a más antigua, dejando primero
 * el rol vigente. Así el timeline no depende del orden manual del array.
 */
export function sortExperience(items: Experience[]): Experience[] {
  return [...items].sort((a, b) => {
    if (!!a.current !== !!b.current) return a.current ? -1 : 1;
    const aEnd = a.endDate ? monthKey(a.endDate, 12) : Number.MAX_SAFE_INTEGER;
    const bEnd = b.endDate ? monthKey(b.endDate, 12) : Number.MAX_SAFE_INTEGER;
    if (aEnd !== bEnd) return bEnd - aEnd;
    return monthKey(b.startDate, 1) - monthKey(a.startDate, 1);
  });
}
