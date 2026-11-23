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

/**
 * Site-wide content and links.
 * Set `canonicalUrl` only when a real production domain exists.
 * Set `social.x` when you want the X profile link to appear.
 */
export const site = {
  name: 'Pablo MG Dev',
  shortName: 'Pablo MG Dev',
  brandMark: 'PABLO MG DEV',
  tagline: 'Digital Lab Archive',
  title: 'Pablo MG Dev — Digital Lab Archive',
  description:
    'Personal archive of experiments in AI, Web3, creative coding and software by Pablo MG Dev.',
  /**
   * Production site URL (no trailing slash), e.g. 'https://pablomg.dev'.
   * Required for canonical, Open Graph image URLs, and sitemap.
   */
  canonicalUrl: '' as string,
  locale: 'en',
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
  nav: [
    { label: 'Index', href: '#index' },
    { label: 'Notes', href: '#notes' },
    { label: 'Out', href: '#out' },
  ] satisfies NavLink[],
  hero: {
    kicker: 'Digital Lab Archive',
    manifesto:
      'A working archive of experiments across AI, Web3, creative coding and software.',
    support:
      'Projects, prototypes and research notes — kept here as they are, not dressed up as a product gallery.',
  },
  domains: ['all', ...archiveDomains] as const,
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
  } satisfies LabNote,
  connect: {
    title: 'Out',
    description: 'Find me on GitHub, X and LinkedIn.',
  },
  footer: {
    note: 'Independent Developer · Digital Lab Archive',
  },
} as const;

export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [
    {
      label: 'GitHub',
      href: site.github,
      external: true,
    },
  ];

  if (site.social.x.trim()) {
    links.push({
      label: 'X',
      href: site.social.x.trim(),
      external: true,
    });
  }

  if (site.social.linkedin.trim()) {
    links.push({
      label: 'LinkedIn',
      href: site.social.linkedin.trim(),
      external: true,
    });
  }

  return links;
}
