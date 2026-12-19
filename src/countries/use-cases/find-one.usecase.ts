import { Injectable } from '@nestjs/common';
import { CountryRepository } from '../repository/country.repository.js';
import { QueryFilter } from 'mongoose';
import { Country } from '../schema/country.schema.js';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class FindOneUsecase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(query: QueryFilter<Country>): Promise<CountryResponseDto> {
    const country = await this.countryRepository.findOne(query);
    return plainToInstance(CountryResponseDto, country);
  }
}
