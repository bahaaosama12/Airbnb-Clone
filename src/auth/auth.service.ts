import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { RefreshTokenDto } from './dtos/refresh.dto.js';
import { RegisterUseCase } from './use-cases/register.usecase.js';
import { LoginUseCase } from './use-cases/login.usecase.js';
import { RefreshTokensUseCase } from './use-cases/refresh-tokens.usecase.js';
import { AuthResponseDto } from './dtos/auth-response.dto.js';


@Injectable()
export class AuthService {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshTokensUseCase: RefreshTokensUseCase,
  ) {}

  async register(body: RegisterDto): Promise<AuthResponseDto> {
    return await this.registerUseCase.execute(body);
  }

  async login(body: LoginDto): Promise<AuthResponseDto> {
    return await this.loginUseCase.execute(body);
  }

  async refreshToken(body: RefreshTokenDto): Promise<AuthResponseDto> {
    return await this.refreshTokensUseCase.execute(body);
  }
}