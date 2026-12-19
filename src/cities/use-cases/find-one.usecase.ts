import { Injectable } from '@nestjs/common';
import { CityRepository } from '../repository/city.repository.js';
import { QueryFilter } from 'mongoose';
import { CityResponseDto } from '../dtos/city-response.dto.js';
import { City } from '../schema/city.schema.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class FindOneUsecase {
  constructor(private readonly cityRepository: CityRepository) {}

  async execute(query: QueryFilter<City>): Promise<CityResponseDto> {
    const city = await this.cityRepository.findOne(query);
    return plainToInstance(CityResponseDto, city);
  }
}
