import { RateLimit } from '../common/rate-limit/rate-limit.decorator.js';
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OtpService } from './otp.service.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { SendOtpDto } from './dtos/send-otp.dto.js';
import { VerifyOtpDto } from './dtos/verify-otp.dto.js';
import { API_TAGS } from '../common/swagger/index.js';
import { SendOtpSwagger, VerifyOtpSwagger } from './swagger/index.js';

@ApiTags(API_TAGS.OTP)
@Controller('otp')
@Public()
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  @SendOtpSwagger()
  @RateLimit('sendOtp')
  @Post('/send')
  @HttpCode(HttpStatus.NO_CONTENT)
  async sendOtp(@Body() body: SendOtpDto): Promise<void> {
    await this.otpService.sendOtp(body.email);
  }

  @VerifyOtpSwagger()
  @RateLimit('verifyOtp')
  @Post('/verify')
  @HttpCode(HttpStatus.NO_CONTENT)
  async verifyOtp(@Body() body: VerifyOtpDto): Promise<void> {
    await this.otpService.verifyOtp(body);
  }
}
