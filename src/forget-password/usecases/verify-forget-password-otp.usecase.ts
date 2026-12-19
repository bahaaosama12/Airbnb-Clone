import { Injectable } from '@nestjs/common';
import { ForgetPasswordRepository } from '../repositories/forget-password.repository.js';
import { VerifyForgetPasswordOtpDto } from '../dtos/verify-forget-password-otp.dto.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class VerifyForgetPasswordOtpUseCase {
  constructor(private readonly repository: ForgetPasswordRepository) {}

  async execute(body: VerifyForgetPasswordOtpDto): Promise<void> {
    const entry = await this.repository.findOneAndUpdate(
      { email: body.email, isVerified: false, expiresAt: { $gt: new Date() }, attempts: { $lt: 5 } },
      { $inc: { attempts: 1 } },
    );
    if (!entry || entry.code !== body.code) throw new BadRequestException('Invalid or expired code');
    const verified = await this.repository.findOneAndUpdate(
      { email: body.email, code: body.code, isVerified: false, expiresAt: { $gt: new Date() } },
      { isVerified: true },
    );
    if (!verified) throw new BadRequestException('Invalid or expired code');
  }
}
