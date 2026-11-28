import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema.js';
import {Model , QueryFilter} from 'mongoose'
import { CreateUserDto } from './dto/create-user.dto.js';
import { BadRequestException } from '../common/errors-handling/custom-exception/bad-request.exception.js';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(body: CreateUserDto) {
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

    return await this.userModel.create({
      ...body,
      password: hashedPassword,
    });
  }

  async findOne(qeary: QueryFilter<User>) {
    return await this.userModel.findOne(qeary);
  }
}
