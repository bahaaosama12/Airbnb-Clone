import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User , UserSchema } from './schemas/user.schema.js';
import { CreateUserUseCase } from './use-cases/create-user.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  providers: [UsersService, CreateUserUseCase],
  exports: [UsersService],
})
export class UsersModule {}
