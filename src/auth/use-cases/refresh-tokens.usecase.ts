import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokenDto } from '../dtos/refresh.dto.js';
import { ForbiddenException } from '../../common/errors-handling/custom-exceptions/forbidden.exception.js';
import {
  generateTokensUsecase,
  hashRefreshToken,
} from './generate-tokens.usecase.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { Roles } from '../../common/constants/index.js';

@Injectable()
export class RefreshTokensUseCase {
  constructor(
    private readonly jwtService: JwtService,
    private readonly generateTokensUsecase: generateTokensUsecase,
  ) {}

  async execute(body: RefreshTokenDto): Promise<AuthResponseDto> {
    type RefreshTokenPayload = {
      payload: { id: string; role: Roles };
      type: string;
    };
    let decodedToken: RefreshTokenPayload;
    try {
      decodedToken = await this.jwtService.verifyAsync(body.refreshToken);
    } catch {
      throw new ForbiddenException('INVALID REFRESH TOKEN');
    }
    if (decodedToken.type !== 'refresh' || !decodedToken.payload?.id)
      throw new ForbiddenException('INVALID REFRESH TOKEN');
    const tokens = await this.generateTokensUsecase.execute(
      decodedToken.payload,
      hashRefreshToken(body.refreshToken),
    );
    return plainToInstance(AuthResponseDto, tokens);
  }
}
