import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema.js';
import {Model , QueryFilter} from 'mongoose'
import { CreateUserDto } from './dto/create-user.dto.js';
import { CreateUserUseCase } from './use-cases/create-user.usecase.js';
import { UserResponseDto } from './dto/user-response.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private createUserUseCase: CreateUserUseCase
  ) {}

  async create(body: CreateUserDto): Promise<UserResponseDto> {
    return await this.createUserUseCase.execute(body);
  }

  async findOne(query: QueryFilter<User>) {
    return await this.userModel.findOne(query);
  }
}
