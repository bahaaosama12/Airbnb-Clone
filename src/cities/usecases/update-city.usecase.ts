import { Injectable } from '@nestjs/common';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { plainToInstance } from 'class-transformer';
import { CityRepository } from '../repository/city.repository.js';
import { UpdateCityDto } from '../dtos/update-city.dto.js';
import { CityResponseDto } from '../dtos/city-response.dto.js';

@Injectable()
export class UpdateCityUsecase {
  constructor(private readonly cityRepository: CityRepository) {}

  async execute(cityId: string, body: UpdateCityDto,): Promise<CityResponseDto> {

    const city = await this.cityRepository.findOne({
      _id: cityId,
      isDeleted: false,
    });
    if (!city) throw new BadRequestException('City not found');


      const existingCityByName = await this.cityRepository.findOne({
        name: body.name,
        country: city.country,
        isDeleted: false,
        _id: { $ne: cityId },
      });
      if (existingCityByName)
        throw new BadRequestException('City Name already exists');


    const updatedCity = await this.cityRepository.findByIdAndUpdate(
      cityId,
      body,
    );
    return plainToInstance(CityResponseDto, updatedCity?.toObject());
  }
}
