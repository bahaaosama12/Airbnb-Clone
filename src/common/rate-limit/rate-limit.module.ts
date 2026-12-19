import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RateLimitGuard } from './rate-limit.guard.js';
import { RATE_LIMIT_MODEL, RateLimitSchema } from './rate-limit.schema.js';
import { RateLimitService } from './rate-limit.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: RATE_LIMIT_MODEL, schema: RateLimitSchema }])],
  providers: [RateLimitService, RateLimitGuard],
  exports: [RateLimitGuard],
})
export class RateLimitModule {}
