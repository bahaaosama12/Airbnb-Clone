import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dtos/register.dto.js';
import {CreateUserDto} from '../../users/dto/create-user.dto.js';
import { UsersService } from '../../users/users.service.js';
import { generateTokensUsecase } from './generate-tokens.usecase.js';
import { AuthResponseDto } from '../dtos/auth-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { Roles } from '../../common/constants/index.js';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly generateTokensUsecase: generateTokensUsecase,
  ) {}

  async execute(body: RegisterDto):Promise<AuthResponseDto> {
    const CreateUserDto: CreateUserDto = { ...body };
    const createdUser = await this.usersService.create(CreateUserDto);
    const { refreshToken, accessToken } =
      await this.generateTokensUsecase.execute({
        id: createdUser._id.toString(),
        role: Roles.USER,
      });
    return plainToInstance(AuthResponseDto, { accessToken, refreshToken });
  }
}