import { Injectable } from '@nestjs/common';
import { OtpRepository } from './repositories/otp.respository.js';
import { BadRequestException } from '../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { SendOtpUseCase } from './usecases/send-otp.usecase.js';
import { VerifyOtpDto } from './dtos/verify-otp.dto.js';
import { VerifyOtpUseCase } from './usecases/verify-otp.usecase.js';
import { FindOtpRawUsecase } from './usecases/find-otp-raw.usecase.js';
import { OtpRawResponseDto } from './dtos/otp-raw-response.dto.js';
import { QueryFilter } from 'mongoose';
import { Otp } from './schemas/otp.schema.js';

@Injectable()
export class OtpService {
  constructor(
    private readonly otpRepository: OtpRepository,
    private readonly sendOtpUseCase: SendOtpUseCase,
    private readonly verifyOtpUseCase: VerifyOtpUseCase,
    private readonly findOtpRawUsecase: FindOtpRawUsecase,
  ) {}

  async consumeVerifiedOtp(email: string, code: string): Promise<void> {
    const otp = await this.otpRepository.findOneAndDelete({
      email, code, isVerified: true, expiresAt: { $gt: new Date() },
    });
    if (!otp) throw new BadRequestException('Invalid or expired verified OTP');
  }

  async sendOtp(email: string): Promise<void> {
    await this.sendOtpUseCase.execute(email);
  }

  async verifyOtp(body: VerifyOtpDto): Promise<void> {
    await this.verifyOtpUseCase.execute(body);
  }

  async findOtpRaw(query: QueryFilter<Otp>): Promise<OtpRawResponseDto> {
    return this.findOtpRawUsecase.execute(query);
  }
}
