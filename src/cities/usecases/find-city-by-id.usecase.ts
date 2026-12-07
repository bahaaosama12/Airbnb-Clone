import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { plainToInstance } from 'class-transformer';
import { CityRepository } from '../repository/city.repository.js';
import { CityResponseDto } from '../dtos/city-response.dto.js';

@Injectable()
export class FindCityByIdUsecase {
  constructor(private readonly cityRepository: CityRepository) {}

  async execute(id: string): Promise<CityResponseDto> {
    const city = await this.cityRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!city) throw new NotFoundException('City not found');
    return plainToInstance(CityResponseDto, city.toObject());
  }
}
