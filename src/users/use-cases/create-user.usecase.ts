import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto.js';
import { BadRequestException } from '../../common/errors-handling/custom-exception/bad-request.exception.js';
import * as bcrypt from 'bcryptjs';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../schemas/user.schema.js';
import { Model } from 'mongoose';
import { UserResponseDto } from '../dto/user-response.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class CreateUserUseCase {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async execute(body: CreateUserDto): Promise<UserResponseDto> {
    const existingUserByEmail = await this.userModel.findOne({
      email: body.email,
    });
    if (existingUserByEmail)
      throw new BadRequestException('Email already exists');

    const existingUserByphoneNumber = await this.userModel.findOne({
      phoneNumber: body.phoneNumber,
    });
    if (existingUserByphoneNumber)
      throw new BadRequestException('Phone Number already exists');

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const createdUser= await this.userModel.create({
      ...body,
      password: hashedPassword,
    });
    return plainToInstance(UserResponseDto, createdUser.toObject());
  }
}
