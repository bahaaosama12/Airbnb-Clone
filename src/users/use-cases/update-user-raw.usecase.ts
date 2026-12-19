import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repository/user.repository.js';
import { ClientSession, QueryFilter, UpdateQuery } from 'mongoose';
import { User } from '../schemas/user.schema.js';

@Injectable()
export class UpdateUserRawUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(
    query: QueryFilter<User>,
    data: UpdateQuery<User>,
    session?: ClientSession,
  ): Promise<void> {
    await this.userRepository.findOneAndUpdate(query, data, { session });
  }
}
