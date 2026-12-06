import { IsMongoId, IsNotEmpty } from 'class-validator';

export class CountryIdDto {
  @IsNotEmpty()
  @IsMongoId({ message: 'Param must be a valid MongoDB ObjectId' })
  id: string;
}