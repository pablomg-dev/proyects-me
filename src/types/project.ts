export type ProjectStatus =
  | 'live'
  | 'prototype'
  | 'experimental'
  | 'case-study'
  | 'private';

export type ProjectCategory =
  | 'AI / Developer Tools'
  | 'Solana / Web3 / NFTs'
  | 'Solana / Fintech / Web3'
  | 'AI-assisted Development / Web Experience'
  | 'AI / Audio & Video'
  | 'AI Agents / Experimental Automation'
  | (string & {});

export type ExternalLink = {
  label: string;
  href: string;
};

export type ProjectVisual =
  | 'docuvoice'
  | 'aftershow'
  | 'solpagos'
  | 'portal'
  | 'subtitle'
  | 'stockmind';

export type Project = {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  status: ProjectStatus;
  context?: string;
  demoUrl?: string;
  githubUrl?: string;
  links?: ExternalLink[];
  /** Optional path under /images/projects/ for a real screenshot later */
  image?: string;
  visual: ProjectVisual;
  featured: boolean;
};

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  prototype: 'Prototype · Devnet',
  experimental: 'Experimental',
  'case-study': 'Case Study · Private',
  private: 'Private',
};
