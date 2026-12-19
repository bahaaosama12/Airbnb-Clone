import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dtos/register.dto.js';
import { UsersService } from '../../users/users.service.js';
import { generateTokensUsecase } from './generate-tokens.usecase.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { Roles } from '../../common/constants/index.js';
import { OtpService } from '../../otp/otp.service.js';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly generateTokensUsecase: generateTokensUsecase,
    private readonly otpService: OtpService,
  ) {}

  async execute(body: RegisterDto): Promise<AuthResponseDto> {
    await this.otpService.consumeVerifiedOtp(body.email, body.otpCode);
    const { name, email, phoneNumber, password } = body;
    const createdUser = await this.usersService.create({ name, email, phoneNumber, password });
    const tokens = await this.generateTokensUsecase.execute({
      id: createdUser._id.toString(), role: Roles.USER,
    });
    return plainToInstance(AuthResponseDto, tokens);
  }
}
