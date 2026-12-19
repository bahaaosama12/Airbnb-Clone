import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import {  UserSchema } from './schemas/user.schema.js';
import { CreateUserUseCase } from './use-cases/create-user.usecase.js';
import { ModelNames } from '../common/data-access/index.js';
import { UserRepository } from './repository/user.repository.js';
import { UsersController } from './users.controller.js';

import { UpdateUserRawUsecase } from './use-cases/update-user-raw.usecase.js';
@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.USERS, schema: UserSchema }]),
  ],
  providers: [UsersService, CreateUserUseCase, UserRepository, UpdateUserRawUsecase],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
