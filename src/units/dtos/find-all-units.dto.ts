import { PaginationDto } from '../../common/data-access/dto/pagination.dto.js';
import { IsOptional, IsString } from 'class-validator';

export class FindAllUnitsDto extends PaginationDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  city?: string;
}
