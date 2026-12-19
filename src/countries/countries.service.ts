import { Injectable } from '@nestjs/common';
import { CreateCountryUsecase } from './use-cases/create-country.usecase.js';
import { CreateCountryDto } from './dtos/create-country.dto.js';
import { CountryResponseDto } from './dtos/country-response.dto.js';
import { FindCountryByIdUsecase } from './use-cases/find-country-by-id.usecase.js';
import { FindAllCountriesUsecase } from './use-cases/find-all-countries.usecase.js';
import { SoftDeleteCountryUsecase } from './use-cases/soft-delete-country.usecase.js';
import { UpdateCountryUsecase } from './use-cases/update-country.usecase.js';
import { UpdateCountryDto } from './dtos/update-country.dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { QueryFilter } from 'mongoose';
import { Country } from './schema/country.schema.js';
import { FindOneUsecase } from './use-cases/find-one.usecase.js';

@Injectable()
export class CountriesService {
  constructor(
    private readonly createCountryUsecase: CreateCountryUsecase,
    private readonly findCountryByIdUsecase: FindCountryByIdUsecase,
    private readonly findAllCountriesUsecase: FindAllCountriesUsecase,
    private readonly softDeleteCountryUsecase: SoftDeleteCountryUsecase,
    private readonly updateCountryUsecase: UpdateCountryUsecase,
    private readonly findOneUsecase: FindOneUsecase,
  ) {}

  async create(body: CreateCountryDto): Promise<CountryResponseDto> {
    return this.createCountryUsecase.execute(body);
  }
  async getCountryById(id: string): Promise<CountryResponseDto> {
    return this.findCountryByIdUsecase.execute(id);
  }
  async findAll(
    query: FindAllDto,
  ): Promise<PaginatedResult<CountryResponseDto>> {
    return this.findAllCountriesUsecase.execute(query);
  }
  async deleteById(id: string): Promise<void> {
    return this.softDeleteCountryUsecase.execute(id);
  }
  async updateById(
    id: string,
    body: UpdateCountryDto,
  ): Promise<CountryResponseDto> {
    return this.updateCountryUsecase.execute(id, body);
  }

  async findOne(query: QueryFilter<Country>): Promise<CountryResponseDto> {
    return this.findOneUsecase.execute(query);
  }
}
