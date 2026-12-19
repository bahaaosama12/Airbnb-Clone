import { PaginationDto } from '../../common/data-access/dto/pagination.dto.js';
import { BookingStatus } from '../enums/booking-status.enum.js';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { SortType } from '../../common/data-access/index.js';

export class FindAllBookingsDto extends PaginationDto {
  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsOptional()
  checkIn?: Date | number;

  @IsOptional()
  checkOut?: Date | number;

  @IsOptional()
  @IsEnum(SortType)
  sortByCreatedAt?: SortType;

  @IsOptional()
  @IsEnum(SortType)
  sortByTotalAmount?: SortType;

  @IsOptional()
  userType: 'guest' | 'host';
}
