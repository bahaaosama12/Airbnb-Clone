import { IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({
    description: 'User Name  ',
    example: 'John Doe',
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'User Email address ',
    example: 'john.doe@example.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User Phone number',
    example: '+1234567890',
  })
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty({
    description: 'User Password',
    example: 'SecurePassword123',
  })
  @IsNotEmpty()
  password: string;
}