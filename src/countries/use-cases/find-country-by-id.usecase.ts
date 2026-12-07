import { Injectable } from '@nestjs/common';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { plainToInstance } from 'class-transformer';
import { CountryRepository } from '../repository/country.repository.js';

@Injectable()
export class FindCountryByIdUsecase {
  constructor(private readonly countryRepository: CountryRepository) {}


  async execute(id: string): Promise<CountryResponseDto> {
    const country = await this.countryRepository.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });
    if (!country) throw new NotFoundException('Country not found');
    return plainToInstance(CountryResponseDto, country.toObject());
  }
}