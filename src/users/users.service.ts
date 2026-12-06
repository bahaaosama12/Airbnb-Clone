import { Injectable } from '@nestjs/common';
import { User } from './schemas/user.schema.js';
import { QueryFilter} from 'mongoose'
import { CreateUserDto } from './dto/create-user.dto.js';
import { CreateUserUseCase } from './use-cases/create-user.usecase.js';
import { UserResponseDto } from './dto/user-response.dto.js';
import { UserRepository } from './repository/user.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly createUserUseCase: CreateUserUseCase,
  ) {}

  async create(body: CreateUserDto): Promise<UserResponseDto> {
    return await this.createUserUseCase.execute(body);
  }

  async findOne(query: QueryFilter<User>) {
    return this.userRepository.findOne(query);
  }
}
