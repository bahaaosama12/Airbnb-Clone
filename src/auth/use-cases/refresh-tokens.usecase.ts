import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { RefreshTokenDto } from '../dtos/refresh.dto.js';
import { ForbiddenException } from '../../common/errors-handling/custom-exceptions/forbidden.exception.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { generateTokensUsecase } from './generate-tokens.usecase.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { RefreshTokenRepository } from '../repository/refresh-token.repository.js';
import { Roles } from '../../common/constants/index.js';

@Injectable()
export class RefreshTokensUseCase {
  constructor(
    private refreshTokenRepository: RefreshTokenRepository,
    private readonly jwtService: JwtService,
    private readonly generateTokensUsecase: generateTokensUsecase,
  ) {}

  async execute(body: RefreshTokenDto): Promise<AuthResponseDto> {
    type RefreshTokenPayload = {
      payload: { id: string; role: string };
      type: string;
    };
    let decodedToken: RefreshTokenPayload;
    try {
      decodedToken = await this.jwtService.verifyAsync(body.refreshToken);
    } catch {
      throw new ForbiddenException('INVALID REFRESH TOKEN');
    }

    if (decodedToken.type !== 'refresh') {
      throw new BadRequestException('INVALID REFRESH TOKEN');
    }

    const refreshTokenDoc = await this.refreshTokenRepository.findOne({
      userId: decodedToken.payload.id,
    });
    if (!refreshTokenDoc) throw new ForbiddenException('INVALID REFRESH TOKEN');

    const isRefreshTokenMatched = await bcrypt.compare(
      body.refreshToken,
      refreshTokenDoc.refreshToken,
    );

    if (!isRefreshTokenMatched)
      throw new ForbiddenException('INVALID REFRESH TOKEN');

    const { accessToken, refreshToken } =
      await this.generateTokensUsecase.execute({
        id: refreshTokenDoc.userId,
        role: decodedToken.payload.role as Roles,
      });
    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}