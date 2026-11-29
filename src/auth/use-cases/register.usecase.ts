import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dtos/register.dto.js';
import {CreateUserDto} from '../../users/dto/create-user.dto.js';
import { UsersService } from '../../users/users.service.js';
import { GenerateTokensUseCase } from './generate-tokens.usecase.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly generateTokensUseCase: GenerateTokensUseCase,
  ) {}

  async execute(body: RegisterDto):Promise<AuthResponseDto> {
    const CreateUserDto: CreateUserDto = { ...body };
    const createdUser = await this.usersService.create(CreateUserDto);
    const { refreshToken, accessToken } =
      await this.generateTokensUseCase.execute(createdUser._id.toString());
    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}