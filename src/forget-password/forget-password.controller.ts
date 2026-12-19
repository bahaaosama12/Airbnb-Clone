import { RateLimit } from '../common/rate-limit/rate-limit.decorator.js';
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/decorators/public.decorator.js';
import { SendForgetPasswordOtpDto } from './dtos/send-forget-password-otp.dto.js';
import { VerifyForgetPasswordOtpDto } from './dtos/verify-forget-password-otp.dto.js';
import { ResetPasswordDto } from './dtos/reset-password.dto.js';
import { ForgetPasswordService } from './forget-password.service.js';
import { API_TAGS } from '../common/swagger/index.js';
import {
  ResetPasswordSwagger,
  SendForgetPasswordOtpSwagger,
  VerifyForgetPasswordOtpSwagger,
} from './swagger/index.js';

@ApiTags(API_TAGS.FORGET_PASSWORD)
@Controller('forget-password')
@Public()
export class ForgetPasswordController {
  constructor(private readonly forgetPasswordService: ForgetPasswordService) {}

  @SendForgetPasswordOtpSwagger()
  @RateLimit('sendReset')
  @Post('/send')
  @HttpCode(HttpStatus.NO_CONTENT)
  async sendForgetPasswordOtp(
    @Body() body: SendForgetPasswordOtpDto,
  ): Promise<void> {
    await this.forgetPasswordService.sendForgetPasswordOtp(body.email);
  }

  @VerifyForgetPasswordOtpSwagger()
  @RateLimit('verifyReset')
  @Post('/verify')
  @HttpCode(HttpStatus.NO_CONTENT)
  async verifyForgetPasswordOtp(
    @Body() dto: VerifyForgetPasswordOtpDto,
  ): Promise<void> {
    await this.forgetPasswordService.verifyForgetPasswordOtp(dto);
  }

  @ResetPasswordSwagger()
  @RateLimit('resetPassword')
  @Post('/reset')
  @HttpCode(HttpStatus.NO_CONTENT)
  async resetPassword(@Body() dto: ResetPasswordDto): Promise<void> {
    await this.forgetPasswordService.resetPassword(dto);
  }
}
