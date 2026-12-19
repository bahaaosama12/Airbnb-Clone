import { UnitFavoriteRepository } from '../repositories/unit-favorite.repository.js';
import { Injectable } from '@nestjs/common';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class RemoveUnitFavoriteUseCase {
  constructor(
    private readonly unitFavoriteRepository: UnitFavoriteRepository,
  ) {}

  async execute(unitId: string, user: CurrentUserData): Promise<void> {
    const deletedFavorite = await this.unitFavoriteRepository.findOneAndDelete({
      unit: unitId,
      user: user._id.toString(),
    });

    if (!deletedFavorite) throw new BadRequestException('Favorite not found');
  }
}
