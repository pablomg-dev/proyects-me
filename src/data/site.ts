export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ExploringContent = {
  title: string;
  body: string;
  footnote: string;
  tags: string[];
};

/**
 * Site-wide content and links.
 * Set `canonicalUrl` only when a real production domain exists.
 * Set `social.x` when you want the X profile link to appear.
 */
export const site = {
  name: 'Pablo MG Dev',
  shortName: 'Pablo MG',
  tagline: 'Personal Dev Lab',
  title: 'Pablo MG Dev — Independent Developer',
  description:
    'Independent developer exploring AI, Web3 and software through experiments and products.',
  /** Leave empty until a definitive domain is ready. */
  canonicalUrl: '' as string,
  locale: 'en',
  github: 'https://github.com/pablomg-dev',
  social: {
    /**
     * X / Twitter profile URL.
     * Leave empty to hide the X link in Connect / Footer.
     * Example: 'https://x.com/your-handle'
     */
    x: '' as string,
  },
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Labs', href: '#labs' },
    { label: 'Exploring', href: '#exploring' },
    { label: 'Connect', href: '#connect' },
  ] satisfies NavLink[],
  hero: {
    eyebrow: 'Independent Developer · Building in Public',
    title: 'Building things at the intersection of AI, Web3 & software.',
    description:
      'Exploring ideas, building products, experimenting with AI and decentralized technologies.',
    tags: ['AI', 'Web3', 'Developer Tools'] as const,
    primaryCta: { label: 'Explore projects', href: '#work' },
    secondaryCta: {
      label: 'GitHub',
      href: 'https://github.com/pablomg-dev',
    },
  },
  exploring: {
    title: 'Currently exploring.',
    body: 'AI agents, voice interfaces, developer tools and the Solana ecosystem.',
    footnote: 'Building, testing, breaking and learning along the way.',
    tags: ['AI agents', 'Voice UI', 'Dev tools', 'Solana'],
  } satisfies ExploringContent,
  connect: {
    title: "Let's connect.",
    description:
      'Always open to connecting with developers, builders and people exploring new technologies.',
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

  return links;
}
