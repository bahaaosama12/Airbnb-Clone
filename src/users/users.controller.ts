import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UsersService } from './users.service.js';
import { ApiTags } from '@nestjs/swagger';
import { API_TAGS } from '../common/swagger/index.js';
import { CreateUserSwagger } from './swagger/index.js';

@ApiTags(API_TAGS.USERS)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // @CreateUserSwagger()
  // @Post()
  // async create(@Body() body: CreateUserDto) {
  //   return this.usersService.create(body);
  // }
}
