import { Controller ,Post,Body} from '@nestjs/common';
import { AuthService,  } from '../auth/auth.service.js';
import {RegisterDto} from './dtos/register.dto.js'
import { LoginDto } from './dtos/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }
  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }
}
