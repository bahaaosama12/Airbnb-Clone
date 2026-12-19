import { describe, expect, it } from 'vitest';
import { getRateLimitWindows } from '../src/common/rate-limit/rate-limit.policy.js';

describe('rate limit windows', () => {
  it('keeps IP and normalized email counters separate', () => {
    const windows = getRateLimitWindows('sendOtp', '127.0.0.1', ' User@Example.com ', 'secret', 1000);
    const other = getRateLimitWindows('sendOtp', '127.0.0.2', 'user@example.com', 'secret', 1000);
    expect(windows).toHaveLength(2);
    expect(windows[0].key).not.toBe(other[0].key);
    expect(windows[1].key).toBe(other[1].key);
    expect(windows.map(w => w.limit)).toEqual([10, 5]);
    expect(windows[1].key).toMatch(/^[a-f0-9]{64}$/);
  });

  it('starts a new counter when the window expires', () => {
    const first = getRateLimitWindows('login', '127.0.0.1', undefined, 'secret', 59_999)[0];
    const next = getRateLimitWindows('login', '127.0.0.1', undefined, 'secret', 60_000)[0];
    expect(first.expiresAt.getTime()).toBe(60_000);
    expect(next.expiresAt.getTime()).toBe(120_000);
    expect(first.key).not.toBe(next.key);
  });

  it('separates policies and secrets', () => {
    const key = getRateLimitWindows('login', 'ip', undefined, 'secret', 1000)[0].key;
    expect(getRateLimitWindows('register', 'ip', undefined, 'secret', 1000)[0].key).not.toBe(key);
    expect(getRateLimitWindows('login', 'ip', undefined, 'other', 1000)[0].key).not.toBe(key);
  });
});
