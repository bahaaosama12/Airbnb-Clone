import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { OtpService } from './otp.service.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { SendOtpDto } from './dtos/send-otp.dto.js';
import { VerifyOtpDto } from './dtos/verify-otp.dto.js';

@Controller('otp')
@Public()
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  // TODO: Add rate limiter
  @Post('/send')
  @HttpCode(HttpStatus.NO_CONTENT)
  async sendOtp(@Body() body: SendOtpDto): Promise<void> {
    await this.otpService.sendOtp(body.email);
  }

  @Post('/verify')
  @HttpCode(HttpStatus.NO_CONTENT)
  async verifyOtp(@Body() body: VerifyOtpDto): Promise<void> {
    await this.otpService.verifyOtp(body);
  }
}
