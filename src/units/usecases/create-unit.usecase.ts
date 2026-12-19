import { Injectable } from '@nestjs/common';
import { UnitRepository } from '../repositories/unit.repository.js';
import { CreateUnitDto } from '../dtos/create-unit.dto.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { UnitValidationUseCase } from './unit-validation.usecase.js';
import { plainToInstance } from 'class-transformer';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';

@Injectable()
export class CreateUnitUseCase {
  constructor(
    private readonly unitsRepository: UnitRepository,
    private readonly unitValidationUseCase: UnitValidationUseCase,
  ) {}

  async execute(
    body: CreateUnitDto,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    await this.unitValidationUseCase.execute(body);

    const unit = await this.unitsRepository.create({
      ...body,
      user: currentUser._id,
    });

    return plainToInstance(UnitResponseDto, unit.toObject());
  }
}
