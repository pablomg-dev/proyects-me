import { defaultLocale, resolveLocale, type Locale } from '../i18n/ui';
import { archiveDomains } from '../types/project';

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type LabNote = {
  /** Short label shown in the notes header. */
  title: string;
  /** Main note body — keep factual. */
  body: string;
  /** Optional mono footnote. Leave empty to hide. */
  footnote: string;
  /** Active workstreams currently open. */
  threads: Array<{
    label: string;
    detail: string;
    status: 'active' | 'paused';
  }>;
  /**
   * Dated log entries — add manually as work happens.
   */
  entries: Array<{
    date: string;
    text: string;
  }>;
};

const shared = {
  name: 'Pablo MG Dev',
  shortName: 'Pablo MG Dev',
  brandMark: 'PABLO MG DEV',
  /**
   * Production site URL (no trailing slash), e.g. 'https://pablomg.dev'.
   * Required for canonical, Open Graph image URLs, and sitemap.
   */
  canonicalUrl: '' as string,
  github: 'https://github.com/pablomg-dev',
  social: {
    /**
     * X / Twitter profile URL.
     * Leave empty to hide the X link in Connect / Footer.
     */
    x: 'https://x.com/W3Paul',
    /**
     * LinkedIn profile URL.
     * Leave empty to hide the LinkedIn link in Connect / Footer.
     */
    linkedin: 'https://www.linkedin.com/in/pablomg-developer/',
  },
  domains: ['all', ...archiveDomains] as const,
} as const;

type LocaleCopy = {
  tagline: string;
  title: string;
  description: string;
  nav: NavLink[];
  hero: {
    kicker: string;
    manifesto: string;
    support: string;
  };
  specimen: {
    label: string;
  };
  index: {
    title: string;
    lead: string;
  };
  notes: LabNote;
  connect: {
    title: string;
    description: string;
  };
  footer: {
    note: string;
  };
  jobTitle: string;
};

const copy: Record<Locale, LocaleCopy> = {
  en: {
    tagline: 'Digital Lab Archive',
    title: 'Pablo MG Dev — Digital Lab Archive',
    description:
      'Personal archive of experiments in AI, Web3, creative coding and software by Pablo MG Dev.',
    nav: [
      { label: 'Index', href: '#index' },
      { label: 'Notes', href: '#notes' },
      { label: 'Links', href: '#links' },
    ],
    hero: {
      kicker: 'Digital Lab Archive',
      manifesto:
        'A working archive of experiments across AI, Web3, creative coding and software.',
      support:
        'Projects, prototypes and research notes — kept here as they are, not dressed up as a product gallery.',
    },
    specimen: {
      label: 'Focus',
    },
    index: {
      title: 'Index',
      lead: 'Everything currently in the archive, ordered as a register.',
    },
    notes: {
      title: 'Lab notes',
      body: 'A short log of what is open right now — separate from the Index, which keeps finished or catalogued work.',
      footnote: '',
      threads: [
        {
          label: 'Voice + docs',
          detail: 'DocuVoice — README-to-podcast flows and multi-voice narration.',
          status: 'active',
        },
        {
          label: 'Solana payments',
          detail: 'Solpagos — USDC payment links on Devnet.',
          status: 'active',
        },
        {
          label: 'Agent loops',
          detail: 'StockMind — experimental trading-agent dashboard research.',
          status: 'paused',
        },
      ],
      entries: [
        {
          date: '2026-11-23',
          text: 'Reframed this site as a Digital Lab Archive — Focus, Index, and live notes instead of a card gallery.',
        },
        {
          date: '2026-11',
          text: 'Portal Oracular — Anna Luna shipped for a client; live site public, source kept private.',
        },
        {
          date: '2026-10',
          text: 'Aftershow prototype for Solana Graveyard Hackathon — ticket → on-chain collectible on Devnet.',
        },
      ],
    },
    connect: {
      title: 'Links',
      description: 'Find me on GitHub, X and LinkedIn.',
    },
    footer: {
      note: 'Independent developer, digital lab archive',
    },
    jobTitle: 'Independent Developer',
  },
  es: {
    tagline: 'Archivo de laboratorio digital',
    title: 'Pablo MG Dev — Archivo de laboratorio digital',
    description:
      'Archivo personal de experimentos en IA, Web3, creative coding y software por Pablo MG Dev.',
    nav: [
      { label: 'Índice', href: '#index' },
      { label: 'Notas', href: '#notes' },
      { label: 'Enlaces', href: '#links' },
    ],
    hero: {
      kicker: 'Archivo de laboratorio digital',
      manifesto:
        'Un archivo en curso de experimentos en IA, Web3, creative coding y software.',
      support:
        'Proyectos, prototipos y notas de investigación — tal cual son, sin vestirlos de galería de producto.',
    },
    specimen: {
      label: 'Enfoque',
    },
    index: {
      title: 'Índice',
      lead: 'Todo lo que hay hoy en el archivo, ordenado como un registro.',
    },
    notes: {
      title: 'Notas de lab',
      body: 'Un registro breve de lo que está abierto ahora — aparte del Índice, que guarda el trabajo terminado o catalogado.',
      footnote: '',
      threads: [
        {
          label: 'Voz + docs',
          detail: 'DocuVoice — flujos de README a podcast y narración multi-voz.',
          status: 'active',
        },
        {
          label: 'Pagos Solana',
          detail: 'Solpagos — links de pago en USDC sobre Devnet.',
          status: 'active',
        },
        {
          label: 'Loops de agentes',
          detail: 'StockMind — investigación experimental de dashboard para agentes de trading.',
          status: 'paused',
        },
      ],
      entries: [
        {
          date: '2026-11-23',
          text: 'Reformulé este sitio como Archivo de laboratorio digital — Enfoque, Índice y notas en vivo en lugar de una galería de cards.',
        },
        {
          date: '2026-11',
          text: 'Portal Oracular — Anna Luna entregado para un cliente; sitio público, código en privado.',
        },
        {
          date: '2026-10',
          text: 'Prototipo Aftershow para Solana Graveyard Hackathon — ticket → coleccionable on-chain en Devnet.',
        },
      ],
    },
    connect: {
      title: 'Enlaces',
      description: 'Encontrame en GitHub, X y LinkedIn.',
    },
    footer: {
      note: 'Desarrollador independiente, archivo de laboratorio digital',
    },
    jobTitle: 'Desarrollador independiente',
  },
};

/**
 * Site-wide content and links for a given locale.
 * English is the default homepage language (`/`); Spanish lives under `/es`.
 */
export function getSite(locale: string | undefined = defaultLocale) {
  const lang = resolveLocale(locale);
  return {
    ...shared,
    locale: lang,
    ...copy[lang],
  };
}

/** @deprecated Prefer getSite(locale) — kept for compatibility. */
export const site = getSite(defaultLocale);

export function getSocialLinks(
  locale: string | undefined = defaultLocale,
): SocialLink[] {
  const current = getSite(locale);
  const links: SocialLink[] = [
    {
      label: 'GitHub',
      href: current.github,
      external: true,
    },
  ];

  if (current.social.x.trim()) {
    links.push({
      label: 'X',
      href: current.social.x.trim(),
      external: true,
    });
  }

  if (current.social.linkedin.trim()) {
    links.push({
      label: 'LinkedIn',
      href: current.social.linkedin.trim(),
      external: true,
    });
  }

  return links;
}

export function localeHomePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}
