import { Injectable } from '@nestjs/common';
import { UnitRepository } from '../repositories/unit.repository.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { FindOneUseCase } from './find-one.usecase.js';
import { CheckUnitAuthUseCase } from './check-unit-auth.usecase.js';

@Injectable()
export class DeleteUnitUsecase {
  constructor(
    private readonly unitRepository: UnitRepository,
    private readonly findOneUseCase: FindOneUseCase,
    private readonly checkUnitAuthUseCase: CheckUnitAuthUseCase,
  ) {}

  async execute(unitId: string, currentUser: CurrentUserData): Promise<void> {
    const unit = await this.findOneUseCase.execute({ _id: unitId });
    this.checkUnitAuthUseCase.execute(unit.user.toString(), currentUser);

    // TODO: If there are no bookings in not completed status related to that unit, the owner can delete all unit-details.
    await this.unitRepository.findByIdAndUpdate(
      unitId,
      { isDeleted: true },
      { returnDocument: 'after' },
    );
  }
}
