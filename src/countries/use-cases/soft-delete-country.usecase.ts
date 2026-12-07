import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { CountryRepository } from '../repository/country.repository.js';

@Injectable()
export class SoftDeleteCountryUsecase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(id: string): Promise<void> {
    const existingCountry = await this.countryRepository.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });
    if (!existingCountry) throw new NotFoundException('Country not found');
    await this.countryRepository.findByIdAndUpdate(id, {
      isDeleted: true,
      deletedAt: new Date(),
    });
  }
}
