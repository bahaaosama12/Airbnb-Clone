import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from '../common/configuration/enviroment.interface.js';
import { MongooseModule } from '@nestjs/mongoose';
import { RefreshToken, RefreshTokenSchema, } from './schemas/refresh-token.schema.js';
import { RegisterUseCase } from './use-cases/register.usecase.js';
import { GenerateTokensUseCase } from './use-cases/generate-tokens.usecase.js';
import { LoginUseCase } from './use-cases/login.usecase.js';
import { RefreshTokensUseCase } from './use-cases/refresh-tokens.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RefreshToken.name, schema: RefreshTokenSchema }
    ]),
    UsersModule,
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
    GenerateTokensUseCase,
    LoginUseCase,
    RefreshTokensUseCase],
  controllers: [AuthController],
})
export class AuthModule {}
