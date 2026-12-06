import { Injectable } from '@nestjs/common';
import { Country } from '../schema/country.schema.js';
import { QueryFilter } from 'mongoose';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { FindAllDto } from '../dtos/find-all.dto.js';
import { CountryRepository } from '../repository/country.repository.js';
import { PaginatedResult } from '../../common/data-access/index.js';

@Injectable()
export class FindAllCountriesUsecase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(
    query: FindAllDto,
  ): Promise<PaginatedResult<CountryResponseDto>> {
    const matchQuery: QueryFilter<Country> = { isDeleted: { $ne: true } };

    if (query?.name) {
      matchQuery.name = { $regex: query.name, $options: 'i' };
    }
    if (query?.countryCode) {
      matchQuery.countryCode = { $regex: query.countryCode, $options: 'i' };
    }

    const result = await this.countryRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
    });

    const countries = plainToInstance(
      CountryResponseDto,
      result.data.map((doc) => doc.toObject()),
    );

    return new PaginatedResult(
      countries,
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
