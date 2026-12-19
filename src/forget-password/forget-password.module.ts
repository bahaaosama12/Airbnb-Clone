import { Module } from '@nestjs/common';
import { ForgetPasswordRepository } from './repositories/forget-password.repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/index.js';
import { ForgetPasswordSchema } from './schemas/forget-password.schema.js';
import { ForgetPasswordController } from './forget-password.controller.js';
import { ForgetPasswordService } from './forget-password.service.js';
import { ResetPasswordUseCase } from './usecases/reset-password.usecase.js';
import { SendForgetPasswordOtpUseCase } from './usecases/send-forget-password-otp.usecase.js';
import { VerifyForgetPasswordOtpUseCase } from './usecases/verify-forget-password-otp.usecase.js';
import { UsersModule } from '../users/users.module.js';
import { MailModule } from '../mail/mail.module.js';
import { RefreshTokenSchema } from '../auth/schemas/refresh-token.schema.js';
import { RefreshTokenRepository } from '../auth/repository/refresh-token.repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.FORGET_PASSWORD, schema: ForgetPasswordSchema },
      { name: ModelNames.REFRESH_TOKENS, schema: RefreshTokenSchema },
    ]),
    UsersModule,
    MailModule,
  ],
  providers: [
    ForgetPasswordRepository,
    RefreshTokenRepository,
    ForgetPasswordService,
    ResetPasswordUseCase,
    SendForgetPasswordOtpUseCase,
    VerifyForgetPasswordOtpUseCase,
  ],
  controllers: [ForgetPasswordController],
})
export class ForgetPasswordModule {}
