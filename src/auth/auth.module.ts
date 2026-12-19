import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from '../common/configuration/enviroment.interface.js';
import { MongooseModule } from '@nestjs/mongoose';
import { RefreshTokenSchema } from './schemas/refresh-token.schema.js';
import { RegisterUseCase } from './use-cases/register.usecase.js';
import { generateTokensUsecase } from './use-cases/generate-tokens.usecase.js';
import { LoginUseCase } from './use-cases/login.usecase.js';
import { RefreshTokensUseCase } from './use-cases/refresh-tokens.usecase.js';
import { ModelNames } from '../common/data-access/index.js';
import { RefreshTokenRepository } from './repository/refresh-token.repository.js';
import { LoginAsUserUsecase } from './use-cases/login-as-user.usecase.js';
import { SystemAdminsModule } from '../system-admins/system-admins.module.js';
import { LoginAsSystemAdminUsecase } from './use-cases/login-as-system-admin.usecase.js';
import { OtpModule } from '../otp/otp.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.REFRESH_TOKENS, schema: RefreshTokenSchema },
    ]),
    UsersModule,
    SystemAdminsModule,
    OtpModule,
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService<EnvironmentInterface>) => ({
        secret: configService.getOrThrow('jwtSecret'),
        signOptions: {
          expiresIn: configService.getOrThrow('accessTokenExpireIn'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [
    AuthService,
    RegisterUseCase,
    generateTokensUsecase,
    LoginUseCase,
    RefreshTokensUseCase,
    RefreshTokenRepository,
    LoginAsUserUsecase,
    LoginAsSystemAdminUsecase,
  ],
  controllers: [AuthController],
  exports: [JwtModule, UsersModule, SystemAdminsModule],
})
export class AuthModule {}
