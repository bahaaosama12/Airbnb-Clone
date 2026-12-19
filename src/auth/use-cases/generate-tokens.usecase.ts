import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomUUID } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from '../../common/configuration/enviroment.interface.js';
import { RefreshTokenRepository } from '../repository/refresh-token.repository.js';
import { JwtPayload } from '../interfaces/jwt-payload.interface.js';
import { ForbiddenException } from '../../common/errors-handling/custom-exceptions/forbidden.exception.js';

export function hashRefreshToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

@Injectable()
export class generateTokensUsecase {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService<EnvironmentInterface>,
  ) {}

  async execute(payload: JwtPayload, previousHash?: string) {
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.jwtService.signAsync(
      { payload, type: 'refresh' },
      {
        expiresIn: this.configService.getOrThrow('refreshTokenExpireIn'),
        jwtid: randomUUID(),
      },
    );
    const filter = previousHash
      ? { userId: payload.id, refreshToken: previousHash }
      : { userId: payload.id };
    const stored = await this.refreshTokenRepository.findOneAndUpdate(
      filter,
      { refreshToken: hashRefreshToken(refreshToken) },
      { returnDocument: 'after', upsert: !previousHash },
    );
    if (!stored) throw new ForbiddenException('INVALID REFRESH TOKEN');
    return { accessToken, refreshToken };
  }
}
