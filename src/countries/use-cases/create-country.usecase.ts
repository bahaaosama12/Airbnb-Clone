import { Injectable } from '@nestjs/common';
import { CreateCountryDto } from '../dtos/create-country.dto.js';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { plainToInstance } from 'class-transformer';
import { CountryRepository } from '../repository/country.repository.js';

@Injectable()
export class CreateCountryUsecase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(body: CreateCountryDto): Promise<CountryResponseDto> {
    const existingCountry = await this.countryRepository.findOne({
      name: body.name,
      isDeleted: { $ne: true },
    });

    if (existingCountry)
      throw new BadRequestException('Country already exists');

    const createdCountry = await this.countryRepository.create(body);    return plainToInstance(CountryResponseDto, createdCountry.toObject());
  }
}