import type { NextFunction, Request, Response } from 'express';

/**
 * Applies baseline security headers without breaking iframe-embedded previews.
 */
export function applySecurityHeaders(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  next();
}

export function parseAllowedOrigins(raw?: string): Set<string> {
  const result = new Set<string>();
  if (!raw) return result;
  for (const part of raw.split(',')) {
    const trimmed = part.trim().replace(/\/+$/, '');
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        result.add(parsed.origin.toLowerCase());
      }
    } catch {
      // Ignore malformed origin entries
    }
  }
  return result;
}

export function isOriginAllowed(
  originHeader: string | undefined,
  requestHost: string | undefined,
  extraAllowedOrigins: ReadonlySet<string>
): boolean {
  if (!originHeader) return true;
  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return false;
  }

  if (parsedOrigin.protocol !== 'http:' && parsedOrigin.protocol !== 'https:') {
    return false;
  }

  const normalizedOrigin = parsedOrigin.origin.toLowerCase();
  if (extraAllowedOrigins.has(normalizedOrigin)) {
    return true;
  }

  const normalizedHost = (requestHost || '').split(',')[0]?.trim().toLowerCase();
  if (normalizedHost && parsedOrigin.host.toLowerCase() === normalizedHost) {
    return true;
  }

  return false;
}

/**
 * Restricts browser cross-origin access on /api/* routes to same-origin requests
 * and any explicitly configured ALLOWED_ORIGINS entries.
 */
export function createApiCorsMiddleware(allowedOriginsEnv?: string) {
  const extraAllowed = parseAllowedOrigins(allowedOriginsEnv);

  return (req: Request, res: Response, next: NextFunction): void => {
    const originHeader = req.headers.origin;
    if (!originHeader) {
      next();
      return;
    }

    const trustProxy = Boolean(req.app?.get?.('trust proxy'));
    const forwardedHost = Array.isArray(req.headers['x-forwarded-host'])
      ? req.headers['x-forwarded-host'][0]
      : req.headers['x-forwarded-host'];
    const requestHost = (trustProxy ? forwardedHost : undefined) || req.headers.host;

    if (!isOriginAllowed(originHeader, requestHost, extraAllowed)) {
      res.status(403).json({ error: 'Cross-origin request blocked.' });
      return;
    }

    const canonicalOrigin = new URL(originHeader).origin;
    res.setHeader('Access-Control-Allow-Origin', canonicalOrigin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }

    next();
  };
}
