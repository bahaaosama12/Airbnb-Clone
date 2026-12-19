import { randomInt } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { ForgetPasswordRepository } from '../repositories/forget-password.repository.js';
import { UsersService } from '../../users/users.service.js';
import { MailService } from '../../mail/mail.service.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class SendForgetPasswordOtpUseCase {
  constructor(
    private readonly forgetPasswordRepository: ForgetPasswordRepository,
    private readonly usersService: UsersService,
    private readonly mailService: MailService,
  ) {}

  async execute(email: string): Promise<void> {
    const user = await this.usersService.findOne({ email });
    if (!user) throw new BadRequestException('User not found');

    const code = this.generateOtp();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

    await this.forgetPasswordRepository.findOneAndUpdate(
      { email },
      { expiresAt, code, isVerified: false, attempts: 0 },
      { upsert: true },
    );

    await this.mailService.sendEmail({
      to: email,
      subject: 'Forget Password OTP',
      text: `Your OTP is ${code}`,
    });
  }

  private generateOtp(): string {
    return randomInt(100000, 1000000).toString();
  }
}
