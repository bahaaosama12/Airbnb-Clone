import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../../users/users.service.js';
import { GenerateTokensUseCase } from './generate-tokens.usecase.js';
import bcrypt from 'bcryptjs';
import { LoginDto } from '../dtos/login.dto.js';
import { I18nService } from 'nestjs-i18n';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly i18nService: I18nService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}
  async execute(body: LoginDto):Promise<AuthResponseDto> {
    const user = await this.usersService.findOne({ email: body.email });
    if (!user)
      throw new BadRequestException(
        this.i18nService.translate('auth.INVALID_CREDENTIALS'),
      );
    const isPasswordMatched = await bcrypt.compare(
      body.password,
      user.password,
    );
    if (!isPasswordMatched)
      throw new BadRequestException(
        this.i18nService.translate('auth.INVALID_CREDENTIALS'),
      );
    const { refreshToken, accessToken } =
      await this.generateTokensUseCase.execute(user._id.toString());
    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });

  }
}
