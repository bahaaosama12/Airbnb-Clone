import { SetMetadata } from '@nestjs/common';
import { RateLimitPolicy } from './rate-limit.policy.js';

export const RATE_LIMIT_POLICY = 'rateLimitPolicy';
export const RateLimit = (policy: RateLimitPolicy) => SetMetadata(RATE_LIMIT_POLICY, policy);
