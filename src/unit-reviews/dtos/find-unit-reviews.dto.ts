import { PaginationDto } from '../../common/data-access/dto/pagination.dto.js';

export class FindUnitReviewDto extends PaginationDto {
  unit: string;
}
