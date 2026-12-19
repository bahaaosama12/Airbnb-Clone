import { Injectable } from '@nestjs/common';
import { UnitRepository } from '../repositories/unit.repository.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';

@Injectable()
export class FindByIdUsecase {
  constructor(private readonly unitsRepository: UnitRepository) {}

  async execute(id: string): Promise<UnitResponseDto> {
    const unit = await this.unitsRepository.findOne({
      _id: id,
      isDeleted: false,
      isActive: true,
    });
    if (!unit) throw new NotFoundException(`Unit with id ${id} not found`);
    return plainToInstance(UnitResponseDto, unit);
  }
}
