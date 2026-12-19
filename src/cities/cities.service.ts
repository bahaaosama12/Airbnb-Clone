import { Injectable } from '@nestjs/common';
import { CreateCityUsecase } from './usecases/create-city.usecase.js';
import { FindAllCitysUsecase } from './usecases/find-all-cities-usecase.js';
import { CreateCityDto } from './dtos/create-city.dto.js';
import { FindAllCitiesDto } from './dtos/find-all-cities.dto.js';
import { CityResponseDto } from './dtos/city-response.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { SoftDeleteCityUsecase } from './usecases/soft-delete-city.usecase.js';
import { UpdateCityUsecase } from './usecases/update-city.usecase.js';
import { FindCityByIdUsecase } from './usecases/find-city-by-id.usecase.js';
import { UpdateCityDto } from './dtos/update-city.dto.js';
import { QueryFilter } from 'mongoose';
import { City } from './schema/city.schema.js';
import { FindOneUsecase } from './use-cases/find-one.usecase.js';


@Injectable()
export class CitiesService {
  constructor(
    private readonly createCityUsecase: CreateCityUsecase,
    private readonly findAllCitiesUsecase: FindAllCitysUsecase,
    private readonly deleteCityUsecase: SoftDeleteCityUsecase,
    private readonly updateCityUsecase: UpdateCityUsecase,
    private readonly findCityByIdUsecase: FindCityByIdUsecase,
    private readonly findOneUsecase: FindOneUsecase,
  ) {}

  async createCity(body: CreateCityDto): Promise<CityResponseDto> {
    return this.createCityUsecase.execute(body);
  }

  async findAllCities(
    query: FindAllCitiesDto,
  ): Promise<PaginatedResult<CityResponseDto>> {
    return this.findAllCitiesUsecase.execute(query);
  }

  async updateCity(
    cityId: string,
    body: UpdateCityDto,
  ): Promise<CityResponseDto> {
    return this.updateCityUsecase.execute(cityId, body);
  }

  async findCityById(cityId: string): Promise<CityResponseDto> {
    return this.findCityByIdUsecase.execute(cityId);
  }

  async deleteCity(cityId: string): Promise<void> {
    return this.deleteCityUsecase.execute(cityId);
  }

  async findOne(query: QueryFilter<City>): Promise<CityResponseDto> {
    return this.findOneUsecase.execute(query);
  }
}
