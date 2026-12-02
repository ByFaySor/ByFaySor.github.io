import type { I18nText } from './cv';

/**
 * Contenido curado para el CV imprimible (PDF A4).
 *
 * El portafolio completo vive en `cv.ts`; aquí solo se define la selección y
 * la redacción pensada para reclutadores: un resumen breve, los proyectos
 * destacados y las habilidades esenciales. La experiencia y la formación se
 * reutilizan desde `cv.ts` para que ambas piezas no se desincronicen.
 */

/** Resumen profesional de 2–3 frases para el encabezado del CV. */
export const cvSummary: I18nText = {
  es: 'Ingeniero de software con más de 9 años de experiencia diseñando y construyendo productos de extremo a extremo. Especializado en backend y arquitecturas limpias, con Node.js, TypeScript, Laravel y PHP; cómodo en frontend con Vue, React, Next.js y Quasar, y en móvil con Flutter. He liderado equipos y llevado a producción plataformas de salud, gobierno, logística, eventos y retail sobre AWS y Azure.',
  en: 'Software engineer with 9+ years of experience designing and building products end to end. Specialized in backend and clean architectures with Node.js, TypeScript, Laravel and PHP; comfortable in modern frontends with Vue, React, Next.js and Quasar, and in mobile with Flutter. I have led teams and taken healthcare, government, logistics, events and retail platforms to production on AWS and Azure.',
};

/** Stack principal, en formato de palabras clave para filtros ATS. */
export const cvCoreStack: string[] = [
  'Node.js',
  'TypeScript',
  'Laravel',
  'PHP',
  'Vue',
  'React',
  'Next.js',
  'Flutter',
  'PostgreSQL',
  'AWS',
  'Docker',
  'CI/CD',
];

export interface CvProjectDoc {
  id: string;
  name: I18nText;
  client: string;
  period: I18nText;
  description: I18nText;
  stack: string[];
}

/** Proyectos destacados con una descripción de una o dos líneas. */
export const cvProjects: CvProjectDoc[] = [
  {
    id: 'servisan-api',
    name: {
      es: 'Gestión de transporte y logística',
      en: 'Transport & Logistics Management',
    },
    client: 'Servisan',
    period: { es: 'oct 2024 — nov 2026', en: 'Oct 2024 — Nov 2026' },
    description: {
      es: 'Plataforma multi-división y multi-rol para logística y transporte de materiales en Florida: backend REST en Node.js y TypeScript, frontend en Next.js y app Flutter publicada en Android e iOS.',
      en: 'Multi-division, multi-role platform for materials logistics and transport in Florida: a Node.js and TypeScript REST backend, a Next.js frontend and a Flutter app published on Android and iOS.',
    },
    stack: ['Node.js', 'TypeScript', 'Next.js', 'Flutter', 'MySQL', 'AWS'],
  },
  {
    id: 'mercado-mayorista',
    name: { es: 'Mercado Mayorista', en: 'Mercado Mayorista' },
    client: 'Wingsoft',
    period: { es: '2022 — 2026', en: '2022 — 2026' },
    description: {
      es: 'Back-office, apps Android y tablet y aplicación de escritorio Windows para los ingresos, accesos y cobros del mayor mercado mayorista de Chile.',
      en: 'Back-office, Android and tablet apps and a Windows desktop application managing entries, access and billing for the largest wholesale market in Chile.',
    },
    stack: ['Node.js', 'Quasar', 'PostgreSQL', 'MongoDB', 'Clean Architecture'],
  },
  {
    id: 'eventos-en-vivo',
    name: { es: 'Plataforma de Eventos en Vivo', en: 'Live Events Platform' },
    client: 'Wingsoft',
    period: { es: '2021 — 2022', en: '2021 — 2022' },
    description: {
      es: 'Plataforma de eventos online con auditorios, networking y videollamadas, con aprovisionamiento automático de la infraestructura de cada evento.',
      en: 'Online events platform with auditoriums, networking and video calls, with automatic provisioning of each event\u2019s infrastructure.',
    },
    stack: ['Laravel', 'Vue', 'PostgreSQL', 'Socket.IO', 'AWS', 'Azure'],
  },
];

/**
 * Habilidades esenciales del CV. El título se toma de `skillGroups` para
 * mantener una única traducción; aquí solo se ajusta la lista de tecnologías.
 */
export const cvSkills: { id: string; items: string[] }[] = [
  {
    id: 'backend',
    items: [
      'Node.js',
      'TypeScript',
      'Express',
      'NestJS',
      'Prisma',
      'Laravel',
      'PHP',
      'Python',
      'Django REST',
      '.NET Core',
    ],
  },
  {
    id: 'frontend',
    items: [
      'Vue.js',
      'React',
      'Next.js',
      'Quasar',
      'Flutter',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Oracle XE'],
  },
  {
    id: 'cloud',
    items: [
      'AWS',
      'Azure',
      'Docker',
      'Git',
      'GitHub Actions',
      'CI/CD',
      'Laravel Forge',
      'Sentry',
    ],
  },
  {
    id: 'architecture',
    items: [
      'Clean Architecture',
      'Arquitectura Hexagonal',
      'SOLID',
      'MVC',
      'SCRUM',
      'Testing unitario e integración',
      'Agentes de IA',
    ],
  },
  {
    id: 'security',
    items: ['OWASP', 'XSS', 'SQL Injection', 'Autenticación de usuarios'],
  },
];

/**
 * Bullets que se muestran por cada rol. Las claves coinciden con el `id` de
 * `experience` / `independentExperience` y los valores con el índice del
 * highlight original. Mantener la selección corta ayuda a que el PDF cierre
 * en dos páginas.
 */
export const cvExperienceSelection: Record<string, number[]> = {
  servisan: [0, 1, 2],
  wingsoft: [0, 1, 3],
  smartcode: [0, 1, 2],
  dtic: [0, 1],
  faysor: [0, 1, 2],
};

/** Máximo de tecnologías mostradas por cada rol. */
export const cvExperienceStackLimit = 10;
