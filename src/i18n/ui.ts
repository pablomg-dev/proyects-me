export const locales = ['en', 'es'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** BCP 47 / Open Graph locale tags. */
export const localeMeta: Record<
  Locale,
  { html: string; og: string; alternateOg: string }
> = {
  en: { html: 'en', og: 'en_US', alternateOg: 'es_ES' },
  es: { html: 'es', og: 'es_ES', alternateOg: 'en_US' },
};

export const ui = {
  en: {
    skipToContent: 'Skip to content',
    navAria: 'Primary',
    menu: 'Menu',
    homeAria: 'home',
    langSwitcherAria: 'Language',
    archiveDomainsAria: 'Archive domains',
    allDomains: 'All',
    register: 'Register',
    project: 'Project',
    domain: 'Domain',
    status: 'Status',
    demo: 'Site',
    openDemo: 'Open site',
    technologies: 'Technologies',
    emptyDomain: 'No projects in this domain yet.',
    workingNotes: 'Working notes',
    openThreads: 'Open threads',
    recentLog: 'Recent log',
    channels: 'Channels',
    footerAria: 'Footer',
    top: 'Top',
    threadStatus: {
      active: 'active',
      paused: 'paused',
    },
    projectStatus: {
      live: 'Live',
      prototype: 'Prototype · Devnet',
      experimental: 'Experimental',
      'case-study': 'Case Study · Private',
      private: 'Private',
    },
  },
  es: {
    skipToContent: 'Saltar al contenido',
    navAria: 'Principal',
    menu: 'Menú',
    homeAria: 'inicio',
    langSwitcherAria: 'Idioma',
    archiveDomainsAria: 'Dominios del archivo',
    allDomains: 'Todos',
    register: 'Registro',
    project: 'Proyecto',
    domain: 'Dominio',
    status: 'Estado',
    demo: 'Sitio',
    openDemo: 'Abrir sitio',
    technologies: 'Tecnologías',
    emptyDomain: 'Todavía no hay proyectos en este dominio.',
    workingNotes: 'Notas de trabajo',
    openThreads: 'Hilos abiertos',
    recentLog: 'Registro reciente',
    channels: 'Canales',
    footerAria: 'Pie de página',
    top: 'Arriba',
    threadStatus: {
      active: 'activo',
      paused: 'en pausa',
    },
    projectStatus: {
      live: 'En vivo',
      prototype: 'Prototipo · Devnet',
      experimental: 'Experimental',
      'case-study': 'Caso de estudio · Privado',
      private: 'Privado',
    },
  },
} as const;

export function t(locale: Locale) {
  return ui[locale];
}
