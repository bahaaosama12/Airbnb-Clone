import { Injectable } from '@nestjs/common';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { plainToInstance } from 'class-transformer';
import { CityRepository } from '../repository/city.repository.js';
import { CreateCityDto } from '../dtos/create-city.dto.js';
import { CityResponseDto } from '../dtos/city-response.dto.js';
import { CountriesService } from '../../countries/countries.service.js';

@Injectable()
export class CreateCityUsecase {
  constructor(
    private readonly cityRepository: CityRepository,
    private readonly countriesService: CountriesService,
  ) {}

  async execute(body: CreateCityDto): Promise<CityResponseDto> {
    const existingCityByName = await this.cityRepository.findOne({
      name: body.name,
      country: body.country,
      isDeleted: false,
    });

    if (existingCityByName)
      throw new BadRequestException('City already exists');

  await this.countriesService.getCountryById(body.country);

    const City = await this.cityRepository.create(body);
    return plainToInstance(CityResponseDto, City.toObject());
  }
}
