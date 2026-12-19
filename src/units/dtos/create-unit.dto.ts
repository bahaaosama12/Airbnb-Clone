import {
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUnitDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(100)
  title: string;

  @IsNotEmpty()
  description: string;

  @IsNotEmpty()
  address: string;

  @IsOptional()
  photos: string[];

  @IsNotEmpty()
  costPerDay: number;

  @IsNotEmpty()
  @IsMongoId()
  country: string;

  @IsNotEmpty()
  @IsMongoId()
  city: string;

  @IsNotEmpty()
  @IsMongoId()
  unitCategory: string;

  @IsOptional()
  user: string;

  @IsNotEmpty()
  roomsCount: number;

  @IsNotEmpty()
  adultsCount: number;

  @IsNotEmpty()
  kidsCount: number;

  @IsNotEmpty()
  hasInternetService: boolean;

  @IsNotEmpty()
  hasKitchen: boolean;

  @IsOptional()
  hasPrivateGarage: boolean;
}
