import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 'docuvoice',
    name: 'DocuVoice',
    description:
      'Turn GitHub documentation into navigable audio podcasts with multiple AI-generated voices.',
    category: 'AI / Developer Tools',
    domain: 'AI',
    technologies: ['Next.js', 'TypeScript', 'ElevenLabs', 'FFmpeg'],
    status: 'live',
    context: 'Also available as an Agensi Skill — README to Podcast.',
    demoUrl: 'https://docu-voice-nine.vercel.app/',
    githubUrl: 'https://github.com/pablomg-dev/docu-voice',
    links: [
      {
        label: 'Agensi Skill',
        href: 'https://www.agensi.io/skills/docuvoice-readme-to-podcast',
      },
    ],
    visual: 'docuvoice',
    featured: true,
    specimen: true,
  },
  {
    id: 'aftershow',
    name: 'Aftershow',
    description:
      "Your event ticket doesn't disappear. It becomes a permanent on-chain collectible and part of your cultural passport.",
    category: 'Solana / Web3 / NFTs',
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
    context:
      'Experimental prototype for Solana Graveyard Hackathon. Built on Solana Devnet — not a production integration.',
    demoUrl: 'https://after-show.vercel.app/',
    githubUrl: 'https://github.com/pablomg-dev/after-show',
    visual: 'aftershow',
    featured: true,
  },
  {
    id: 'solpagos',
    name: 'Solpagos',
    description:
      'Create payment links and receive USDC directly through compatible Solana wallets.',
    category: 'Solana / Fintech / Web3',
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
    context: 'Experimental project using Solana Devnet.',
    demoUrl: 'https://sol-pagos.vercel.app/',
    githubUrl: 'https://github.com/pablomg-dev/sol-pagos',
    visual: 'solpagos',
    featured: true,
  },
  {
    id: 'portal-oracular',
    name: 'Portal Oracular — Anna Luna',
    description:
      'An interactive oracular experience that combines web development, AI-assisted workflows and a distinctive digital product experience.',
    category: 'AI-assisted Development / Web Experience',
    domain: 'Creative',
    technologies: ['Astro', 'AI-assisted workflows'],
    status: 'case-study',
    context:
      'Client project — live site only. Source code is private and not shared.',
    demoUrl: 'https://elportaloraculardeannaluna.com/',
    visual: 'portal',
    featured: true,
  },
  {
    id: 'video-subtitle-mvp',
    name: 'Video Subtitle MVP',
    description:
      'An automatic video subtitler powered by Groq Whisper AI, with editable subtitles and SRT export.',
    category: 'AI / Audio & Video',
    domain: 'AI',
    technologies: ['Next.js', 'TypeScript', 'Groq Whisper', 'FFmpeg.wasm'],
    status: 'live',
    demoUrl: 'https://video-subtitle-mvp.vercel.app',
    githubUrl: 'https://github.com/pablomg-dev/video-subtitle-mvp',
    visual: 'subtitle',
    featured: false,
  },
  {
    id: 'stockmind',
    name: 'StockMind',
    description:
      'An experimental AI trading agent with a real-time dashboard, technical indicators and Kraken integration.',
    category: 'AI Agents / Experimental Automation',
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
    context:
      'Experimental research project — not a financial service or production investment tool.',
    githubUrl: 'https://github.com/pablomg-dev/stock-mind',
    visual: 'stockmind',
    featured: false,
  },
];

/** Homepage Specimen — set `specimen: true` on exactly one project. */
export const specimenProject =
  projects.find((project) => project.specimen) ?? projects[0];

/** Full archive index (includes the specimen). */
export const archiveProjects = projects;

/** @deprecated Prefer archiveProjects — kept for compatibility. */
export const featuredProjects = projects.filter((project) => project.featured);

/** @deprecated Prefer archiveProjects — kept for compatibility. */
export const labProjects = projects.filter((project) => !project.featured);
