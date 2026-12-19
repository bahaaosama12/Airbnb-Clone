import { Injectable } from '@nestjs/common';
import { UpdateUnitDto } from '../dtos/update-unit.dto.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { UnitRepository } from '../repositories/unit.repository.js';
import { CheckUnitAuthUseCase } from './check-unit-auth.usecase.js';
import { UnitValidationUseCase } from './unit-validation.usecase.js';
import { plainToInstance } from 'class-transformer';
import { FindOneUseCase } from './find-one.usecase.js';

@Injectable()
export class UpdateUnitUseCase {
  constructor(
    private readonly unitRepository: UnitRepository,
    private readonly checkUnitAuthUseCase: CheckUnitAuthUseCase,
    private readonly unitValidationUseCase: UnitValidationUseCase,
    private readonly findOneUseCase: FindOneUseCase,
  ) {}

  async execute(
    id: string,
    body: UpdateUnitDto,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    const unit = await this.findOneUseCase.execute({ _id: id });
    this.checkUnitAuthUseCase.execute(unit.user.toString(), currentUser);
    await this.unitValidationUseCase.execute(body);

    // TODO: If there are no bookings in not completed status related to that unit, the owner can edit all unit-details.
    const updatedUnit = await this.unitRepository.findByIdAndUpdate(
      id,
      {
        $set: body,
      },
      { returnDocument: 'after' },
    );

    // 4) return the updated unit data
    return plainToInstance(UnitResponseDto, updatedUnit?.toObject());
  }
}
