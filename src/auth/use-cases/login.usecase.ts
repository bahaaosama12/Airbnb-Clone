import { Injectable } from '@nestjs/common';
import { LoginDto } from '../dtos/login.dto.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { Roles } from '../../common/constants/index.js';
import { LoginAsUserUsecase } from './login-as-user.usecase.js';
import { LoginAsSystemAdminUsecase } from './login-as-system-admin.usecase.js';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly loginAsUserUsecase: LoginAsUserUsecase,
    private readonly loginAsSystemAdminUsecase: LoginAsSystemAdminUsecase,
  ) {}

  async execute(body: LoginDto): Promise<AuthResponseDto> {
    if (body.role.includes(Roles.USER)) {
      return this.loginAsUserUsecase.execute(body);
    }
    return this.loginAsSystemAdminUsecase.execute(body);
  }
}