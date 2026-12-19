import { Injectable } from '@nestjs/common';
import { VerifyOtpDto } from '../dtos/verify-otp.dto.js';
import { OtpRepository } from '../repositories/otp.respository.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class VerifyOtpUseCase {
  constructor(private readonly otpRepository: OtpRepository) {}

  async execute(body: VerifyOtpDto): Promise<void> {
    const otp = await this.otpRepository.findOneAndUpdate(
      { email: body.email, isVerified: false, expiresAt: { $gt: new Date() }, attempts: { $lt: 5 } },
      { $inc: { attempts: 1 } },
    );
    if (!otp || otp.code !== body.code) throw new BadRequestException('Invalid or expired OTP');
    const verified = await this.otpRepository.findOneAndUpdate(
      { email: body.email, code: body.code, isVerified: false, expiresAt: { $gt: new Date() } },
      { isVerified: true },
    );
    if (!verified) throw new BadRequestException('Invalid or expired OTP');
  }
}
