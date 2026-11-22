import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dtos/register.dto.js';
import { UsersService } from '../users/users.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private  readonly usersService:UsersService ,
    private  readonly: JwtService,
   ) {}

  async register(body: RegisterDto){
    const CreateUserDto: CreateUserDto ={...body}
   await this.usersService.create(CreateUserDto);
  }
}
