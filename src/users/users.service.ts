import { Injectable } from '@nestjs/common';
import { User } from './schemas/user.schema.js';
import { ClientSession, QueryFilter, UpdateQuery } from 'mongoose'
import { CreateUserDto } from './dto/create-user.dto.js';
import { CreateUserUseCase } from './use-cases/create-user.usecase.js';
import { UserResponseDto } from './dto/user-response.dto.js';
import { UserRepository } from './repository/user.repository.js';
import { plainToInstance } from 'class-transformer';
import { UpdateUserRawUsecase } from './use-cases/update-user-raw.usecase.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly updateUserRawUsecase: UpdateUserRawUsecase,
  ) {}

  async create(body: CreateUserDto): Promise<UserResponseDto> {
    return await this.createUserUseCase.execute(body);
  }

  async findOne(query: QueryFilter<User>): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne(query);
    return plainToInstance(UserResponseDto, user);
  }

  async updateUserRaw(
    query: QueryFilter<User>,
    data: UpdateQuery<User>,
    session?: ClientSession,
  ): Promise<void> {
    return this.updateUserRawUsecase.execute(query, data, session);
  }
}
