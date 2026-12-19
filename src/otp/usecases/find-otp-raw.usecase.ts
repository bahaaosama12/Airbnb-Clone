import { Injectable } from '@nestjs/common';
import { OtpRepository } from '../repositories/otp.respository.js';
import { QueryFilter } from 'mongoose';
import { Otp } from '../schemas/otp.schema.js';
import { OtpRawResponseDto } from '../dtos/otp-raw-response.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class FindOtpRawUsecase {
  constructor(private readonly otpRepository: OtpRepository) {}

  async execute(query: QueryFilter<Otp>): Promise<OtpRawResponseDto> {
    const otp = await this.otpRepository.findOne(query);
    return plainToInstance(OtpRawResponseDto, otp);
  }
}
