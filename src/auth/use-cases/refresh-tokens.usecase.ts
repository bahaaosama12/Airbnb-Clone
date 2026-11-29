import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { InjectModel } from '@nestjs/mongoose';
import { RefreshToken } from '../schemas/refresh-token.schema.js';
import { Model } from 'mongoose';
import { RefreshTokenDto } from '../dtos/refresh.dto.js';
import { ForbiddenException } from '../../common/errors-handling/custom-exception/forbidden.exception.js';
import { BadRequestException } from '../../common/errors-handling/custom-exception/bad-request.exception.js';
import { GenerateTokensUseCase } from './generate-tokens.usecase.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class RefreshTokensUseCase {
  constructor(
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshToken>,
    private readonly jwtService: JwtService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}

  async execute(body: RefreshTokenDto): Promise<AuthResponseDto> {
    type RefreshTokenPayload = { userId: string; type: string };
    let decodedToken: RefreshTokenPayload;
    try {
      decodedToken = await this.jwtService.verifyAsync(body.refreshToken);
    } catch {
      throw new ForbiddenException('INVALID REFRESH TOKEN');
    }

    if (decodedToken.type !== 'refresh') {
      throw new BadRequestException('INVALID REFRESH TOKEN');
    }

    const refreshTokenDoc = await this.refreshTokenModel.findOne({
      userid: decodedToken.userId,
    });
    if (!refreshTokenDoc) throw new ForbiddenException('INVALID REFRESH TOKEN');

    const isRefreshTokenMatched = await bcrypt.compare(
      body.refreshToken,
      refreshTokenDoc.refreshToken,
    );

    if (!isRefreshTokenMatched)
      throw new ForbiddenException('INVALID REFRESH TOKEN');

    const { accessToken, refreshToken } =
      await this.generateTokensUseCase.execute(refreshTokenDoc.userid);
    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}