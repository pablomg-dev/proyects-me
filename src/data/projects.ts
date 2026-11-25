import { defaultLocale, resolveLocale, type Locale } from '../i18n/ui';
import type { ExternalLink, Project, ProjectCategory } from '../types/project';

type ProjectBase = Omit<Project, 'description' | 'category' | 'context' | 'links'> & {
  i18n: Record<
    Locale,
    {
      description: string;
      category: ProjectCategory;
      context?: string;
      links?: ExternalLink[];
    }
  >;
};

const projectCatalog: ProjectBase[] = [
  {
    id: 'docuvoice',
    name: 'DocuVoice',
    domain: 'AI',
    technologies: ['Next.js', 'TypeScript', 'ElevenLabs', 'FFmpeg'],
    status: 'live',
    demoUrl: 'https://docu-voice-nine.vercel.app/',
    githubUrl: 'https://github.com/pablomg-dev/docu-voice',
    visual: 'docuvoice',
    featured: true,
    specimen: true,
    i18n: {
      en: {
        description:
          'Turn GitHub documentation into navigable audio podcasts with multiple AI-generated voices.',
        category: 'AI / Developer Tools',
        context: 'Also available as an Agensi Skill — README to Podcast.',
        links: [
          {
            label: 'Agensi Skill',
            href: 'https://www.agensi.io/skills/docuvoice-readme-to-podcast',
          },
        ],
      },
      es: {
        description:
          'Convertí documentación de GitHub en podcasts de audio navegables con varias voces generadas por IA.',
        category: 'IA / Herramientas para developers',
        context: 'También disponible como Agensi Skill — README to Podcast.',
        links: [
          {
            label: 'Agensi Skill',
            href: 'https://www.agensi.io/skills/docuvoice-readme-to-podcast',
          },
        ],
      },
    },
  },
  {
    id: 'aftershow',
    name: 'Aftershow',
    domain: 'Web3',
    technologies: [
      'Next.js',
      'TypeScript',
      'Solana',
      'Metaplex',
      'UMI',
      'Wallet Adapter',
    ],
    status: 'prototype',
    demoUrl: 'https://after-show.vercel.app/',
    githubUrl: 'https://github.com/pablomg-dev/after-show',
    visual: 'aftershow',
    featured: true,
    i18n: {
      en: {
        description:
          "Your event ticket doesn't disappear. It becomes a permanent on-chain collectible and part of your cultural passport.",
        category: 'Solana / Web3 / NFTs',
        context:
          'Experimental prototype for Solana Graveyard Hackathon. Built on Solana Devnet — not a production integration.',
      },
      es: {
        description:
          'Tu ticket de evento no desaparece. Se convierte en un coleccionable permanente on-chain y parte de tu pasaporte cultural.',
        category: 'Solana / Web3 / NFTs',
        context:
          'Prototipo experimental para Solana Graveyard Hackathon. Construido en Solana Devnet — no es una integración de producción.',
      },
    },
  },
  {
    id: 'solpagos',
    name: 'Solpagos',
    domain: 'Web3',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Solana',
      'Neon PostgreSQL',
    ],
    status: 'experimental',
    demoUrl: 'https://sol-pagos.vercel.app/',
    githubUrl: 'https://github.com/pablomg-dev/sol-pagos',
    visual: 'solpagos',
    featured: true,
    i18n: {
      en: {
        description:
          'Create payment links and receive USDC directly through compatible Solana wallets.',
        category: 'Solana / Fintech / Web3',
        context: 'Experimental project using Solana Devnet.',
      },
      es: {
        description:
          'Creá links de pago y recibí USDC directo en wallets de Solana compatibles.',
        category: 'Solana / Fintech / Web3',
        context: 'Proyecto experimental sobre Solana Devnet.',
      },
    },
  },
  {
    id: 'portal-oracular',
    name: 'Portal Oracular — Anna Luna',
    domain: 'Creative',
    technologies: ['Astro', 'AI-assisted workflows'],
    status: 'case-study',
    demoUrl: 'https://elportaloraculardeannaluna.com/',
    visual: 'portal',
    featured: true,
    i18n: {
      en: {
        description:
          'An interactive oracular experience that combines web development, AI-assisted workflows and a distinctive digital product experience.',
        category: 'AI-assisted Development / Web Experience',
        context:
          'Client project — live site only. Source code is private and not shared.',
      },
      es: {
        description:
          'Una experiencia oracular interactiva que combina desarrollo web, flujos asistidos por IA y un producto digital con identidad propia.',
        category: 'Desarrollo asistido por IA / Experiencia web',
        context:
          'Proyecto para cliente — solo el sitio en vivo. El código fuente es privado y no se comparte.',
      },
    },
  },
  {
    id: 'video-subtitle-mvp',
    name: 'Video Subtitle MVP',
    domain: 'AI',
    technologies: ['Next.js', 'TypeScript', 'Groq Whisper', 'FFmpeg.wasm'],
    status: 'live',
    demoUrl: 'https://video-subtitle-mvp.vercel.app',
    githubUrl: 'https://github.com/pablomg-dev/video-subtitle-mvp',
    visual: 'subtitle',
    featured: false,
    i18n: {
      en: {
        description:
          'An automatic video subtitler powered by Groq Whisper AI, with editable subtitles and SRT export.',
        category: 'AI / Audio & Video',
      },
      es: {
        description:
          'Un subtitulador automático de video impulsado por Groq Whisper AI, con subtítulos editables y exportación SRT.',
        category: 'IA / Audio y video',
      },
    },
  },
  {
    id: 'stockmind',
    name: 'StockMind',
    domain: 'Experiments',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'Gemini',
      'SQLite',
      'WebSockets',
    ],
    status: 'experimental',
    githubUrl: 'https://github.com/pablomg-dev/stock-mind',
    visual: 'stockmind',
    featured: false,
    i18n: {
      en: {
        description:
          'An experimental AI trading agent with a real-time dashboard, technical indicators and Kraken integration.',
        category: 'AI Agents / Experimental Automation',
        context:
          'Experimental research project — not a financial service or production investment tool.',
      },
      es: {
        description:
          'Un agente experimental de trading con IA, dashboard en tiempo real, indicadores técnicos e integración con Kraken.',
        category: 'Agentes de IA / Automatización experimental',
        context:
          'Proyecto de investigación experimental — no es un servicio financiero ni una herramienta de inversión en producción.',
      },
    },
  },
];

function localizeProject(project: ProjectBase, locale: Locale): Project {
  const { i18n, ...base } = project;
  const copy = i18n[locale];
  return {
    ...base,
    description: copy.description,
    category: copy.category,
    context: copy.context,
    links: copy.links,
  };
}

export function getProjects(locale: string | undefined = defaultLocale): Project[] {
  const lang = resolveLocale(locale);
  return projectCatalog.map((project) => localizeProject(project, lang));
}

/** Homepage Specimen — set `specimen: true` on exactly one project. */
export function getSpecimenProject(locale: string | undefined = defaultLocale) {
  const list = getProjects(locale);
  return list.find((project) => project.specimen) ?? list[0];
}

/** Full archive index (includes the specimen). */
export function getArchiveProjects(locale: string | undefined = defaultLocale) {
  return getProjects(locale);
}

/** @deprecated Prefer getProjects(locale). */
export const projects = getProjects(defaultLocale);

/** @deprecated Prefer getSpecimenProject(locale). */
export const specimenProject = getSpecimenProject(defaultLocale);

/** @deprecated Prefer getArchiveProjects(locale). */
export const archiveProjects = getArchiveProjects(defaultLocale);

/** @deprecated Prefer archiveProjects — kept for compatibility. */
export const featuredProjects = projects.filter((project) => project.featured);

/** @deprecated Prefer archiveProjects — kept for compatibility. */
export const labProjects = projects.filter((project) => !project.featured);
