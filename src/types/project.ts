import { defaultLocale, resolveLocale, t, type Locale } from '../i18n/ui';

export type ProjectStatus =
  | 'live'
  | 'prototype'
  | 'experimental'
  | 'case-study'
  | 'private';

export type ProjectDomain =
  | 'AI'
  | 'Web3'
  | 'Creative'
  | 'Software'
  | 'Experiments';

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
  /** Archive domain used for filtering on the homepage. */
  domain: ProjectDomain;
  technologies: string[];
  status: ProjectStatus;
  context?: string;
  demoUrl?: string;
  githubUrl?: string;
  links?: ExternalLink[];
  /** Optional path under /images/projects/ for a real screenshot later */
  image?: string;
  visual: ProjectVisual;
  /** Kept for compatibility; used for secondary emphasis in the index. */
  featured: boolean;
  /**
   * When true, this project is the homepage Specimen.
   * Only one project should have specimen: true.
   */
  specimen?: boolean;
};

/** @deprecated Prefer getStatusLabel(locale) — English labels kept for compatibility. */
export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  prototype: 'Prototype · Devnet',
  experimental: 'Experimental',
  'case-study': 'Case Study · Private',
  private: 'Private',
};

export function getStatusLabel(
  locale: string | undefined = defaultLocale,
): Record<ProjectStatus, string> {
  const lang = resolveLocale(locale) as Locale;
  return { ...t(lang).projectStatus };
}

export const archiveDomains: ProjectDomain[] = [
  'AI',
  'Web3',
  'Creative',
  'Software',
  'Experiments',
];
