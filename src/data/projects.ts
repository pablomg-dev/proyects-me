import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 'docuvoice',
    name: 'DocuVoice',
    description:
      'Turn GitHub documentation into navigable audio podcasts with multiple AI-generated voices.',
    category: 'AI / Developer Tools',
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
  },
  {
    id: 'aftershow',
    name: 'Aftershow',
    description:
      "Your event ticket doesn't disappear. It becomes a permanent on-chain collectible and part of your cultural passport.",
    category: 'Solana / Web3 / NFTs',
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
    technologies: ['Astro', 'AI-assisted workflows'],
    status: 'case-study',
    context: 'Case Study — Private Project. Repository is private; public demo URL pending.',
    visual: 'portal',
    featured: true,
  },
  {
    id: 'video-subtitle-mvp',
    name: 'Video Subtitle MVP',
    description:
      'An automatic video subtitler powered by Groq Whisper AI, with editable subtitles and SRT export.',
    category: 'AI / Audio & Video',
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

export const featuredProjects = projects.filter((project) => project.featured);
export const labProjects = projects.filter((project) => !project.featured);
