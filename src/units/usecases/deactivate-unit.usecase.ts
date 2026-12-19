import { Injectable } from '@nestjs/common';
import { UnitRepository } from '../repositories/unit.repository.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { FindOneUseCase } from './find-one.usecase.js';
import { CheckUnitAuthUseCase } from './check-unit-auth.usecase.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class DeactivateUnitUsecase {
  constructor(
    private readonly unitRepository: UnitRepository,
    private readonly findOneUseCase: FindOneUseCase,
    private readonly checkUnitAuthUseCase: CheckUnitAuthUseCase,
  ) {}

  async execute(
    unitId: string,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    const unit = await this.findOneUseCase.execute({ _id: unitId });
    this.checkUnitAuthUseCase.execute(unit.user.toString(), currentUser);

    if (unit.isDeleted) throw new BadRequestException('Unit is deleted');

    // TODO: If there are no bookings in not completed status related to that unit, the owner can delete all unit-details.

    const updatedUnit = await this.unitRepository.findByIdAndUpdate(
      unitId,
      { isActive: false },
      { returnDocument: 'after', lean: true },
    );

    return plainToInstance(UnitResponseDto, updatedUnit);
  }
}
