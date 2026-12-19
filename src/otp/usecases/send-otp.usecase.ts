import { randomInt } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { OtpRepository } from '../repositories/otp.respository.js';
import { UsersService } from '../../users/users.service.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { MailService } from '../../mail/mail.service.js';

@Injectable()
export class SendOtpUseCase {
  constructor(
    private readonly otpRepository: OtpRepository,
    private readonly usersService: UsersService,
    private readonly mailService: MailService,
  ) {}

  async execute(email: string): Promise<void> {
    await this.validateBeforeSendOtp(email);

    const code = this.generateOtp();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

    await this.otpRepository.findOneAndUpdate(
      { email },
      { code, expiresAt, isVerified: false, attempts: 0 },
      { upsert: true },
    );

    await this.mailService.sendEmail({
      to: email,
      subject: 'OTP Verification',
      text: `Your OTP is ${code}`,
    });
  }

  private async validateBeforeSendOtp(email: string) {
    const otpExistenceAndVerified = await this.otpRepository.findOne({
      email,
      isVerified: true,
    });

    if (otpExistenceAndVerified) {
      const existingUser = await this.usersService.findOne({ email });
      if (existingUser) throw new BadRequestException('Email already verified');
    }
  }

  private generateOtp(): string {
    return randomInt(100000, 1000000).toString();
  }
}
