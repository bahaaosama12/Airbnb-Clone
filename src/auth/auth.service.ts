import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dtos/register.dto.js';
import { UsersService } from '../users/users.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dtos/login.dto.js';
import { BadRequestException } from '../common/errors-handling/custom-exception/bad-request.exception.js';
import { I18nService } from 'nestjs-i18n';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private  readonly usersService:UsersService ,
    private  readonly jwtService: JwtService,
    private readonly i18nService : I18nService
   ) {}

  async register(body: RegisterDto){
    const CreateUserDto: CreateUserDto ={...body}
   const createdUser = await this.usersService.create(CreateUserDto);
    return await this.generateTokens(createdUser._id.toString());
  }

  async login(body: LoginDto) {
    const user = await this .usersService.findOne({ email: body.email});
    if(!user)
      throw new BadRequestException(
      this.i18nService.translate('auth.INVALID_CREDENTIALS')
    );
    const isPasswordMatched = await bcrypt.compare(
      body.password,
      user.password);
    if(!isPasswordMatched)
      throw new BadRequestException(
        this.i18nService.translate('auth.INVALID_CREDENTIALS'),
      );
    return await this.generateTokens(user._id.toString());
  }

  private async generateTokens(userId: string) {
    const  accessToken = await this.jwtService.signAsync({ userId });
    return { accessToken };
  }


}
