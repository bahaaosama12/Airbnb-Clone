import { Schema } from 'mongoose';

export const RATE_LIMIT_MODEL = 'RequestRateLimit';

export interface RateLimitRecord {
  _id: string;
  count: number;
  expiresAt: Date;
}

export const RateLimitSchema = new Schema<RateLimitRecord>({
  _id: { type: String, required: true },
  count: { type: Number, required: true },
  expiresAt: { type: Date, required: true },
}, { versionKey: false });

RateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
