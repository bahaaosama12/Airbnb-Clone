import { Injectable } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { plainToInstance } from 'class-transformer';
import { PaginatedResult } from '../../common/data-access/index.js';
import { CityRepository } from '../repository/city.repository.js';
import { FindAllCitiesDto } from '../dtos/find-all-cities.dto.js';
import { CityResponseDto } from '../dtos/city-response.dto.js';
import { City } from '../schema/city.schema.js';
import { CountryResponseDto } from '../../countries/dtos/country-response.dto.js';

@Injectable()
export class FindAllCitysUsecase {
  constructor(private readonly cityRepository: CityRepository) {}

  async execute(
    query: FindAllCitiesDto,
  ): Promise<PaginatedResult<CityResponseDto>> {

    const matchQuery: QueryFilter<City> = {
      isDeleted: false
    };

    if (query?.name) matchQuery.name = { $regex: query.name, $options: 'i' };
    if (query?.country) matchQuery.country = { $regex: query.country, $options: 'i' };


    const result = await this.cityRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
      populate: [{ path: 'country', select: 'name' }],
      lean: true,
    });

    return plainToInstance(PaginatedResult<CityResponseDto>, result);
  }
}
