import { IsNotEmpty } from 'class-validator';

export class UpdateUnitAvgRateAndCountDto {
  @IsNotEmpty()
  unitId: string;

  @IsNotEmpty()
  ratingCount: number;

  @IsNotEmpty()
  ratingAvg: number;
}
