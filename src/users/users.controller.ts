import { Controller } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { ApiTags } from '@nestjs/swagger';
import { API_TAGS } from '../common/swagger/index.js';

@ApiTags(API_TAGS.USERS)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
}
