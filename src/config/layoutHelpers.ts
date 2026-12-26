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

/**
 * Groups an ordered list of visible card filenames into display rows.
 * Consecutive `halfWidth` cards are paired side by side (2 per row);
 * full-width or unpaired cards occupy their own single-item row.
 */
export function groupCardRows(
  filenames: string[],
  svgMeta: Record<string, { halfWidth?: boolean }>
): string[][] {
  const rows: string[][] = [];
  let pendingHalf: string | null = null;

  for (const filename of filenames) {
    if (svgMeta[filename]?.halfWidth) {
      if (pendingHalf) {
        rows.push([pendingHalf, filename]);
        pendingHalf = null;
      } else {
        pendingHalf = filename;
      }
    } else {
      if (pendingHalf) {
        rows.push([pendingHalf]);
        pendingHalf = null;
      }
      rows.push([filename]);
    }
  }
  if (pendingHalf) {
    rows.push([pendingHalf]);
  }
  return rows;
}

export function formatLastUpdatedLabel(config: MixtapeConfig): string {
  const parsed = config.lastUpdatedAt ? new Date(config.lastUpdatedAt) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  const isoDate = date.toISOString().slice(0, 10);
  const isoTime = date.toISOString().slice(11, 16);
  return `${isoDate} ${isoTime} UTC`;
}

const UNSAFE_SCHEME_RE = /^(?:javascript|vbscript|data|file):/i;
const HAS_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;
const CONTROL_AND_SPACE_RE = /[\x00-\x20\x7f]+/g;

function sanitizeHttpUrl(raw: string): string | null {
  const compact = String(raw ?? '').replace(CONTROL_AND_SPACE_RE, '');
  if (!compact || UNSAFE_SCHEME_RE.test(compact)) {
    return null;
  }
  const candidate = HAS_SCHEME_RE.test(compact) ? compact : `https://${compact}`;
  if (!/^https?:\/\//i.test(candidate)) {
    return null;
  }
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

function sanitizeHandleOrUrl(raw: string, buildFromHandle: (handle: string) => string): string | null {
  const compact = String(raw ?? '').replace(CONTROL_AND_SPACE_RE, '');
  if (!compact || UNSAFE_SCHEME_RE.test(compact)) {
    return null;
  }
  if (HAS_SCHEME_RE.test(compact)) {
    return sanitizeHttpUrl(compact);
  }
  const handle = compact.replace(/^@/, '').replace(/^\/+/, '');
  return handle ? sanitizeHttpUrl(buildFromHandle(handle)) : null;
}

function sanitizeEmailHref(raw: string): string | null {
  const compact = String(raw ?? '').replace(CONTROL_AND_SPACE_RE, '');
  if (!compact || UNSAFE_SCHEME_RE.test(compact)) {
    return null;
  }
  const address = compact.replace(/^mailto:/i, '');
  if (!address || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(address)) {
    return null;
  }
  return `mailto:${address}`;
}

export function formatSocialLinks(config: MixtapeConfig): FormattedSocialLink[] {
  const username =
    (typeof config.username === 'string' ? config.username : '')
      .trim()
      .replace(/[^a-zA-Z0-9-]/g, '') || 'username';
  const links: FormattedSocialLink[] = [
    {
      kind: 'github',
      filename: 'link-github.svg',
      label: 'GitHub',
      href: `https://github.com/${username}`,
    },
  ];

  const websiteHref = sanitizeHttpUrl(config.website || '');
  if (websiteHref) {
    links.push({
      kind: 'website',
      filename: 'link-website.svg',
      label: 'Website',
      href: websiteHref,
    });
  }

  const linkedinHref = sanitizeHandleOrUrl(config.linkedin || '', (handle) => {
    const clean = handle.replace(/^in\//i, '');
    return `https://linkedin.com/in/${clean}`;
  });
  if (linkedinHref) {
    links.push({
      kind: 'linkedin',
      filename: 'link-linkedin.svg',
      label: 'LinkedIn',
      href: linkedinHref,
    });
  }

  const twitterHref = sanitizeHandleOrUrl(config.twitter || '', (handle) => `https://x.com/${handle}`);
  if (twitterHref) {
    links.push({
      kind: 'twitter',
      filename: 'link-twitter.svg',
      label: 'X / Twitter',
      href: twitterHref,
    });
  }

  const emailHref = sanitizeEmailHref(config.email || '');
  if (emailHref) {
    links.push({
      kind: 'email',
      filename: 'link-email.svg',
      label: 'Email',
      href: emailHref,
    });
  }

  return links;
}
