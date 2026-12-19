import { Injectable } from '@nestjs/common';
import { UnitFavoriteRepository } from '../repositories/unit-favorite.repository.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { UnitsService } from '../../units/units.service.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class AddUnitFavoriteUseCase {
  constructor(
    private readonly unitFavoriteRepository: UnitFavoriteRepository,
    private readonly unitsService: UnitsService,
  ) {}

  async execute(unitId: string, currentUser: CurrentUserData): Promise<void> {
    // 1) find unit by id, check unit exists
    const unit = await this.unitsService.findById(unitId);

    // 2) Logged-In users can’t add his units to his favourites list
    if (unit.user.toString() === currentUser._id.toString())
      throw new BadRequestException(
        'You can’t add your units to your favourites list',
      );

    // 3) check if the unit is already in the user's favorites
    const existingFavorite = await this.unitFavoriteRepository.findOne({
      user: currentUser._id.toString(),
      unit: unitId,
    });
    if (existingFavorite) return;

    // 4) add the unit to the user's favorites
    await this.unitFavoriteRepository.create({
      user: currentUser._id.toString(),
      unit: unitId,
    });
  }
}
