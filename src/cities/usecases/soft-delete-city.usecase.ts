import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { CityRepository } from '../repository/city.repository.js';

@Injectable()
export class SoftDeleteCityUsecase {
  constructor(private readonly cityRepository: CityRepository) {}

  async execute(cityId: string): Promise<void> {
    const existingCity = await this.cityRepository.findOne({
      _id: cityId,
      isDeleted: false,
    });
    if (!existingCity) throw new NotFoundException('City not found');
    await this.cityRepository.findByIdAndUpdate(cityId, {
      isDeleted: true,
      deletedAt: new Date(),
    });
  }
}
