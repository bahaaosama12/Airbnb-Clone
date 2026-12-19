import { describe, expect, it } from 'vitest';
import { hashRefreshToken } from '../src/auth/use-cases/generate-tokens.usecase.js';

describe('hashRefreshToken', () => {
  it('produces a stable digest', () => {
    expect(hashRefreshToken('token')).toBe(hashRefreshToken('token'));
    expect(hashRefreshToken('token')).toMatch(/^[a-f0-9]{64}$/);
  });

  it('distinguishes tokens with the same first 72 characters', () => {
    const prefix = 'a'.repeat(72);
    expect(hashRefreshToken(prefix + '1')).not.toBe(hashRefreshToken(prefix + '2'));
  });
});
