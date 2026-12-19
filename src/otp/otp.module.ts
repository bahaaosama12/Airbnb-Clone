import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/index.js';
import { OtpSchema } from './schemas/otp.schema.js';
import { OtpRepository } from './repositories/otp.respository.js';
import { OtpController } from './otp.controller.js';
import { OtpService } from './otp.service.js';
import { SendOtpUseCase } from './usecases/send-otp.usecase.js';
import { VerifyOtpUseCase } from './usecases/verify-otp.usecase.js';
import { UsersModule } from '../users/users.module.js';
import { MailModule } from '../mail/mail.module.js';
import { FindOtpRawUsecase } from './usecases/find-otp-raw.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.OTP, schema: OtpSchema }]),
    UsersModule,
    MailModule,
  ],
  providers: [
    OtpRepository,
    OtpService,
    SendOtpUseCase,
    VerifyOtpUseCase,
    FindOtpRawUsecase,
  ],
  controllers: [OtpController],
  exports: [OtpService],
})
export class OtpModule {}
