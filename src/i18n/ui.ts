export const defaultLang = 'es' as const;
export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

/** Códigos BCP-47 para metadatos SEO/Open Graph. */
export const htmlLang: Record<Lang, string> = {
  es: 'es-VE',
  en: 'en-US',
};

/**
 * Cadenas de la interfaz del sitio (no del contenido del CV).
 * El contenido traducible vive en `src/data/cv.ts`.
 */
export const ui = {
  es: {
    'meta.title': 'Adrian Romero — Ingeniero de software y desarrollador full stack',
    'meta.description':
      'Portafolio y currículum de Adrian Romero (FaySor), ingeniero de software y desarrollador full stack con más de 9 años de experiencia en Laravel, Node.js, Vue, React, PostgreSQL y arquitecturas limpias.',
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.education': 'Educación',
    'nav.contact': 'Contacto',
    'nav.cv': 'CV',
    'nav.menu': 'Abrir menú de navegación',
    'nav.close': 'Cerrar menú de navegación',
    'nav.home': 'Inicio',
    'action.print': 'Imprimir / PDF',
    'action.contact': 'Contáctame',
    'action.viewProjects': 'Ver proyectos',
    'action.viewLinkedin': 'Ver LinkedIn',
    'action.certificate': 'Ver certificado',
    'action.cv': 'CV / PDF',
    'toggle.theme': 'Cambiar tema de color',
    'lang.switch': 'Cambiar idioma',
    'lang.current': 'Idioma actual',
    'a11y.newTab': '(se abre en una pestaña nueva)',
    'hero.status': 'Disponible para nuevos retos',
    'hero.role': 'Ingeniero de software y desarrollador full stack',
    'hero.summary':
      'Diseño y construyo productos de software de extremo a extremo: backends escalables, frontends modernos y arquitecturas limpias. Nueve años convirtiendo problemas complejos en sistemas que aguantan producción.',
    'about.eyebrow': 'Perfil profesional',
    'about.title': 'Sobre mí',
    'about.lead':
      'Ingeniero de software con más de 9 años de experiencia, especializado en backend y en arquitecturas limpias. Convierto ideas complejas en productos de software mantenibles y escalables.',
    'about.fact.location': 'Ubicación',
    'about.fact.experience': 'Experiencia',
    'about.fact.experience.value': '9+ años',
    'about.fact.focus': 'Enfoque',
    'about.fact.focus.value': 'Backend, Frontend y full stack',
    'about.fact.availability': 'Disponibilidad',
    'about.fact.availability.value': 'Remoto',
    'experience.eyebrow': 'Trayectoria',
    'experience.current': 'Actual',
    'experience.title': 'Experiencia profesional',
    'experience.lead':
      'Más de nueve años creando software para empresas de salud, emergencias, gobierno, turismo, eventos, comercio mayorista, logística y transporte, automotriz y retail, en Venezuela, Chile y proyectos con operación en Estados Unidos. Los roles marcados «En paralelo» se compaginaron con otro empleo.',
    'experience.employmentTitle': 'Experiencia laboral',
    'experience.independentTitle': 'Estudio independiente',
    'experience.independentLead':
      'Proyectos propios y colaboraciones selectas, fuera del timeline de empleo.',
    'experience.parallel': 'En paralelo',
    'projects.eyebrow': 'Trabajo',
    'projects.title': 'Proyectos destacados',
    'projects.lead':
      'Selección de productos y plataformas en los que he participado como desarrollador, desde sistemas de gobierno hasta plataformas de eventos a escala.',
    'projects.showMore': 'Ver más proyectos',
    'projects.showLess': 'Ver menos proyectos',
    'skills.eyebrow': 'Tecnologías',
    'skills.title': 'Habilidades técnicas',
    'skills.lead':
      'Stack y herramientas que utilizo para llevar productos desde la idea hasta producción.',
    'education.eyebrow': 'Formación',
    'education.title': 'Educación y certificaciones',
    'education.lead': 'Formación académica y aprendizaje continuo.',
    'education.credentials': 'Certificaciones',
    'recommendations.eyebrow': 'Testimonios',
    'recommendations.title': 'Lo que dicen de mi trabajo',
    'contact.eyebrow': 'Hablemos',
    'contact.title': '¿Trabajamos juntos?',
    'contact.lead':
      'Estoy abierto a nuevas oportunidades, proyectos freelance y colaboraciones. Escríbeme y te responderé lo antes posible.',
    'contact.email': 'Correo',
    'contact.phone': 'Teléfono',
    'contact.location': 'Ubicación',
    'contact.linkedin': 'LinkedIn',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.built': 'Hecho con Astro.',
    'footer.backToTop': 'Volver arriba',

    'cv.title': 'CV — Adrian Romero, ingeniero de software',
    'cv.description':
      'CV en PDF de Adrian Romero (FaySor), ingeniero de software y desarrollador full stack con más de 9 años de experiencia. Versión A4 lista para reclutadores.',
    'cv.documentTitle': 'Currículum profesional',
    'cv.download': 'Descargar PDF',
    'cv.print': 'Imprimir',
    'cv.back': 'Volver al portafolio',
    'cv.updated': 'Actualizado en diciembre de 2026',
    'cv.core': 'Stack principal',
    'cv.recommendation': 'Recomendación',
    'cv.hint': 'PDF A4 · listo para descargar o imprimir',
  },
  en: {
    'meta.title': 'Adrian Romero — Software Engineer & Full Stack Developer',
    'meta.description':
      'Portfolio and résumé of Adrian Romero (FaySor), Software Engineer and Full Stack Developer with 9+ years of experience in Laravel, Node.js, Vue, React, PostgreSQL and clean architecture.',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'nav.cv': 'Résumé',
    'nav.menu': 'Open navigation menu',
    'nav.close': 'Close navigation menu',
    'nav.home': 'Home',
    'action.print': 'Print / PDF',
    'action.contact': 'Get in touch',
    'action.viewProjects': 'View projects',
    'action.viewLinkedin': 'View LinkedIn',
    'action.certificate': 'View certificate',
    'action.cv': 'Résumé / PDF',
    'toggle.theme': 'Toggle color theme',
    'lang.switch': 'Switch language',
    'lang.current': 'Current language',
    'a11y.newTab': '(opens in a new tab)',
    'hero.status': 'Open to new challenges',
    'hero.role': 'Software Engineer, Full Stack Developer',
    'hero.summary':
      'I design and build software end to end: scalable backends, modern frontends and clean architectures. Nine years turning complex problems into systems that hold up in production.',
    'about.eyebrow': 'Professional profile',
    'about.title': 'About me',
    'about.lead':
      'Full Stack Developer with 9+ years of experience, specialized in backend and clean architectures. I turn complex ideas into maintainable, scalable software products.',
    'about.fact.location': 'Location',
    'about.fact.experience': 'Experience',
    'about.fact.experience.value': '9+ years',
    'about.fact.focus': 'Focus',
    'about.fact.focus.value': 'Backend and full stack',
    'about.fact.availability': 'Availability',
    'about.fact.availability.value': 'Remote only',
    'experience.eyebrow': 'Career',
    'experience.current': 'Current',
    'experience.title': 'Professional experience',
    'experience.lead':
      'More than nine years building software for healthcare, emergency response, government, tourism, events, wholesale commerce, logistics and transport, automotive and retail companies across Venezuela, Chile and projects operating in the United States. Roles marked “In parallel” were held alongside another job.',
    'experience.employmentTitle': 'Employment',
    'experience.independentTitle': 'Independent studio',
    'experience.independentLead':
      'Personal projects and select collaborations, outside the employment timeline.',
    'experience.parallel': 'In parallel',
    'projects.eyebrow': 'Work',
    'projects.title': 'Featured projects',
    'projects.lead':
      'A selection of products and platforms I have helped build, from government systems to large-scale event platforms.',
    'projects.showMore': 'Show more projects',
    'projects.showLess': 'Show fewer projects',
    'skills.eyebrow': 'Technologies',
    'skills.title': 'Technical skills',
    'skills.lead': 'The stack and tools I use to take products from idea to production.',
    'education.eyebrow': 'Background',
    'education.title': 'Education & certifications',
    'education.lead': 'Academic background and continuous learning.',
    'education.credentials': 'Certifications',
    'recommendations.eyebrow': 'Testimonials',
    'recommendations.title': 'What people say about my work',
    'contact.eyebrow': "Let's talk",
    'contact.title': 'Shall we work together?',
    'contact.lead':
      'I am open to new opportunities, freelance projects and collaborations. Write to me and I will get back to you as soon as possible.',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.linkedin': 'LinkedIn',
    'footer.rights': 'All rights reserved.',
    'footer.built': 'Built with Astro.',
    'footer.backToTop': 'Back to top',

    'cv.title': 'Résumé — Adrian Romero, software engineer',
    'cv.description':
      'PDF résumé of Adrian Romero (FaySor), software engineer and full stack developer with 9+ years of experience. A recruiter-ready A4 document.',
    'cv.documentTitle': 'Professional résumé',
    'cv.download': 'Download PDF',
    'cv.print': 'Print',
    'cv.back': 'Back to portfolio',
    'cv.updated': 'Updated December 2026',
    'cv.core': 'Core stack',
    'cv.recommendation': 'Recommendation',
    'cv.hint': 'A4 PDF · ready to download or print',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];
