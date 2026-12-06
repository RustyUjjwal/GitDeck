import { MixtapeConfig } from '../types/studio';

export interface FormattedSocialLink {
  kind: 'github' | 'website' | 'linkedin' | 'twitter' | 'email';
  filename:
    | 'link-github.svg'
    | 'link-website.svg'
    | 'link-linkedin.svg'
    | 'link-twitter.svg'
    | 'link-email.svg';
  label: string;
  href: string;
}

export function isCardVisible(config: MixtapeConfig, filename: string): boolean {
  if (config.templateId === 'mixtape' && filename === 'spine.svg' && !config.showSpine) {
    return false;
  }
  return !config.hiddenCards?.[filename];
}

export function getOrderedCardFilenames(
  config: MixtapeConfig,
  defaultOrder: string[]
): string[] {
  const custom = config.cardOrder?.[config.templateId];
  if (!Array.isArray(custom) || custom.length === 0) {
    return defaultOrder;
  }
  const validSet = new Set(defaultOrder);
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const filename of custom) {
    if (validSet.has(filename) && !seen.has(filename)) {
      ordered.push(filename);
      seen.add(filename);
    }
  }
  for (const filename of defaultOrder) {
    if (!seen.has(filename)) {
      ordered.push(filename);
    }
  }
  return ordered;
}

export function formatLastUpdatedLabel(config: MixtapeConfig): string {
  const parsed = config.lastUpdatedAt ? new Date(config.lastUpdatedAt) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  const isoDate = date.toISOString().slice(0, 10);
  const isoTime = date.toISOString().slice(11, 16);
  return `${isoDate} ${isoTime} UTC`;
}

export function formatSocialLinks(config: MixtapeConfig): FormattedSocialLink[] {
  const username = config.username.trim() || 'username';
  const links: FormattedSocialLink[] = [
    {
      kind: 'github',
      filename: 'link-github.svg',
      label: 'GitHub',
      href: `https://github.com/${username}`,
    },
  ];

  const website = config.website.trim();
  if (website) {
    links.push({
      kind: 'website',
      filename: 'link-website.svg',
      label: 'Website',
      href: /^https?:\/\//i.test(website) ? website : `https://${website}`,
    });
  }

  const linkedin = config.linkedin.trim();
  if (linkedin) {
    const href = /^https?:\/\//i.test(linkedin)
      ? linkedin
      : `https://linkedin.com/in/${linkedin.replace(/^@/, '').replace(/^in\//, '')}`;
    links.push({
      kind: 'linkedin',
      filename: 'link-linkedin.svg',
      label: 'LinkedIn',
      href,
    });
  }

  const twitter = config.twitter.trim();
  if (twitter) {
    const href = /^https?:\/\//i.test(twitter)
      ? twitter
      : `https://x.com/${twitter.replace(/^@/, '')}`;
    links.push({
      kind: 'twitter',
      filename: 'link-twitter.svg',
      label: 'X / Twitter',
      href,
    });
  }

  const email = config.email.trim();
  if (email) {
    links.push({
      kind: 'email',
      filename: 'link-email.svg',
      label: 'Email',
      href: email.startsWith('mailto:') ? email : `mailto:${email}`,
    });
  }

  return links;
}
