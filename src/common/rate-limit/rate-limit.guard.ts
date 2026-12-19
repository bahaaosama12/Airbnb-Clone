import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request, Response } from 'express';
import { RATE_LIMIT_POLICY } from './rate-limit.decorator.js';
import { RateLimitPolicy } from './rate-limit.policy.js';
import { RateLimitService } from './rate-limit.service.js';

@Injectable()
export class RateLimitGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly service: RateLimitService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const policy = this.reflector.getAllAndOverride<RateLimitPolicy>(RATE_LIMIT_POLICY, [
      context.getHandler(), context.getClass(),
    ]);
    if (!policy) return true;
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const retryAfter = await this.service.check(
      policy, request.ip || request.socket.remoteAddress || 'unknown', request.body?.email,
    );
    if (retryAfter !== undefined) {
      http.getResponse<Response>().setHeader('Retry-After', retryAfter);
      throw new HttpException('Too many requests', HttpStatus.TOO_MANY_REQUESTS);
    }
    return true;
  }
}
