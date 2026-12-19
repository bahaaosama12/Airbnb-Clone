import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { SendForgetPasswordOtpDto } from './dtos/send-forget-password-otp.dto.js';
import { VerifyForgetPasswordOtpDto } from './dtos/verify-forget-password-otp.dto.js';
import { ResetPasswordDto } from './dtos/reset-password.dto.js';
import { ForgetPasswordService } from './forget-password.service.js';

@Controller('forget-password')
@Public()
export class ForgetPasswordController {
  constructor(private readonly forgetPasswordService: ForgetPasswordService) {}

  @Post('/send')
  @HttpCode(HttpStatus.NO_CONTENT)
  async sendForgetPasswordOtp(
    @Body() body: SendForgetPasswordOtpDto,
  ): Promise<void> {
    await this.forgetPasswordService.sendForgetPasswordOtp(body.email);
  }

  @Post('/verify')
  @HttpCode(HttpStatus.NO_CONTENT)
  async verifyForgetPasswordOtp(
    @Body() dto: VerifyForgetPasswordOtpDto,
  ): Promise<void> {
    await this.forgetPasswordService.verifyForgetPasswordOtp(dto);
  }

  @Post('/reset')
  @HttpCode(HttpStatus.NO_CONTENT)
  async resetPassword(@Body() dto: ResetPasswordDto): Promise<void> {
    await this.forgetPasswordService.resetPassword(dto);
  }
}
