import { createHmac } from 'node:crypto';

export const rateLimitPolicies = {
  login: { limit: 10, emailLimit: 20, windowMs: 60_000 },
  register: { limit: 20, windowMs: 60_000 },
  refresh: { limit: 60, windowMs: 60_000 },
  sendOtp: { limit: 10, emailLimit: 5, windowMs: 600_000 },
  verifyOtp: { limit: 30, emailLimit: 20, windowMs: 600_000 },
  sendReset: { limit: 10, emailLimit: 5, windowMs: 600_000 },
  verifyReset: { limit: 30, emailLimit: 20, windowMs: 600_000 },
  resetPassword: { limit: 20, windowMs: 600_000 },
} as const;

export type RateLimitPolicy = keyof typeof rateLimitPolicies;

export function getRateLimitWindows(
  policy: RateLimitPolicy,
  ip: string,
  email: unknown,
  secret: string,
  now: number,
) {
  const rule: { limit: number; emailLimit?: number; windowMs: number } = rateLimitPolicies[policy];
  const start = Math.floor(now / rule.windowMs) * rule.windowMs;
  const expiresAt = new Date(start + rule.windowMs);
  const identities = [{ kind: 'ip', value: ip, limit: rule.limit }];
  if (rule.emailLimit && typeof email === 'string' && email.trim()) {
    identities.push({ kind: 'email', value: email.trim().toLowerCase(), limit: rule.emailLimit });
  }
  return identities.map(({ kind, value, limit }) => ({
    key: createHmac('sha256', secret).update(JSON.stringify([policy, kind, value, start])).digest('hex'),
    limit,
    expiresAt,
  }));
}
