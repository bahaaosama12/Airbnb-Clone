import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EnvironmentInterface } from '../configuration/enviroment.interface.js';
import { getRateLimitWindows, RateLimitPolicy } from './rate-limit.policy.js';
import { RATE_LIMIT_MODEL, RateLimitRecord } from './rate-limit.schema.js';

@Injectable()
export class RateLimitService {
  constructor(
    @InjectModel(RATE_LIMIT_MODEL) private readonly model: Model<RateLimitRecord>,
    private readonly config: ConfigService<EnvironmentInterface>,
  ) {}

  async check(policy: RateLimitPolicy, ip: string, email: unknown): Promise<number | undefined> {
    const now = Date.now();
    const windows = getRateLimitWindows(policy, ip, email, this.config.getOrThrow('jwtSecret'), now);
    for (const window of windows) {
      let count: number;
      try {
        const record = await this.model.findOneAndUpdate(
          { _id: window.key },
          { $inc: { count: 1 }, $setOnInsert: { expiresAt: window.expiresAt } },
          { upsert: true, returnDocument: 'after' },
        ).orFail();
        count = record.count;
      } catch {
        throw new ServiceUnavailableException('Rate limit service unavailable');
      }
      if (count > window.limit) return Math.max(1, Math.ceil((window.expiresAt.getTime() - now) / 1000));
    }
    return undefined;
  }
}
