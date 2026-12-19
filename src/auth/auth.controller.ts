import { RateLimit } from '../common/rate-limit/rate-limit.decorator.js';
import { Controller, Post, Body, Get, Logger } from '@nestjs/common';
import { AuthService} from './auth.service.js';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { RefreshTokenDto } from './dtos/refresh.dto.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SignupSwagger } from './swagger/register.swagger.js';
import { API_TAGS } from '../common/swagger/constant.js';
import { LoginSwagger } from './swagger/login.swagger.js';
import { RefreshTokenSwagger } from './swagger/refresh-token.swagger.js';
import { AuthResponseDto } from './dtos/auth-response.dto.js';
import { Public } from './decorators/public.decorator.js';
import {
  CurrentAccount,
  Principal,
} from './decorators/current-account.decorator.js';

@ApiTags(API_TAGS.AUTH)
@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);
  constructor(private readonly authService: AuthService) {}

  @Public()
  @SignupSwagger()
  @RateLimit('register')
  @Post('register')
  register(@Body() body: RegisterDto): Promise<AuthResponseDto> {
    return this.authService.register(body);
  }
  @Public()
  @LoginSwagger()
  @RateLimit('login')
  @Post('login')
  login(@Body() body: LoginDto): Promise<AuthResponseDto> {
    return this.authService.login(body);
  }

  @Public()
  @RefreshTokenSwagger()
  @RateLimit('refresh')
  @Post('refresh-token')
  refreshToken(@Body() body: RefreshTokenDto): Promise<AuthResponseDto> {
    return this.authService.refreshToken(body);
  }

  @ApiBearerAuth()
  @Get('me')
  getMe(@CurrentAccount() principal: Principal) {
    return principal;
  }
}
