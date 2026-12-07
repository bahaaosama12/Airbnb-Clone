import { Injectable } from '@nestjs/common';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { plainToInstance } from 'class-transformer';
import { UpdateCountryDto } from '../dtos/update-country.dto.js';
import { CountryRepository } from '../repository/country.repository.js';

@Injectable()
export class UpdateCountryUsecase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(
    countryId: string,
    body: UpdateCountryDto,
  ): Promise<CountryResponseDto> {
    const country = await this.countryRepository.findOne({
      _id: countryId,
      isDeleted: { $ne: true },
    });
    if (!country) throw new BadRequestException('Country not found');

    if (body?.name) {
      const existingCountry = await this.countryRepository.findOne({
        name: body.name,
        isDeleted: { $ne: true },
        _id: { $ne: countryId },
      });
      if (existingCountry)
        throw new BadRequestException('Country Name already exists');
    }

    const updatedCountry = await this.countryRepository.findByIdAndUpdate(
      countryId,
      body,
      { returnDocument: 'after' },
    );
    return plainToInstance(CountryResponseDto, updatedCountry?.toObject());
  }
}
