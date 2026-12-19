import { Injectable } from '@nestjs/common';
import { CreateUnitUseCase } from './usecases/create-unit.usecase.js';
import { CreateUnitDto } from './dtos/create-unit.dto.js';
import { CurrentUserData } from '../auth/interfaces/principal.interface.js';
import { UnitResponseDto } from './dtos/unit-response.dto.js';
import { UpdateUnitDto } from './dtos/update-unit.dto.js';
import { UpdateUnitUseCase } from './usecases/update-unit.usecase.js';
import { FindAllUnitsDto } from './dtos/find-all-units.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { FindAllUseCase } from './usecases/find-all.usecase.js';
import { FindByIdUsecase } from './usecases/find-by-id.usecase.js';
import { FindAllByUserUseCase } from './usecases/find-all-by-user.usecase.js';
import { DeleteUnitUsecase } from './usecases/delete-unit.usecase.js';
import { DeactivateUnitUsecase } from './usecases/deactivate-unit.usecase.js';
import { ActivateUnitUsecase } from './usecases/activate-unit.usecase.js';
import { DeleteUnitPhotosDto } from './dtos/delete-unit-photos.dto.js';
import { DeleteUnitPhotosUseCase } from './usecases/delete-unit-photos.usecase.js';
import { UpdateUnitPhotosDto } from './dtos/update-unit-photos.dto.js';
import { UpdateUnitPhotosUsecase } from './usecases/update-unit-photos.usecase.js';
import { MulterFile } from '../files-upload/types/multer-file.type.js';
import { UpdateUnitAvgRateAndCountUsecase } from './usecases/update-unit-avg-rate-and-count.usecase.js';
import { UpdateUnitAvgRateAndCountDto } from './dtos/update-unit-avg-rate-and-count.dto.js';
import { ClientSession } from 'mongoose';
import { UnitReviewsDto } from './dtos/unit-reviews.dto.js';
import { FindUnitReviewsUsecase } from './usecases/find-unit-reviews.usecase.js';
import { PaginationDto } from '../common/data-access/dto/pagination.dto.js';

@Injectable()
export class UnitsService {
  constructor(
    private readonly createUnitUseCase: CreateUnitUseCase,
    private readonly updateUnitUseCase: UpdateUnitUseCase,
    private readonly findAllUseCase: FindAllUseCase,
    private readonly findByIdUsecase: FindByIdUsecase,
    private readonly findAllByUserUseCase: FindAllByUserUseCase,
    private readonly deleteUnitUsecase: DeleteUnitUsecase,
    private readonly activateUnitUsecase: ActivateUnitUsecase,
    private readonly deactivateUnitUsecase: DeactivateUnitUsecase,
    private readonly deleteUnitPhotosUseCase: DeleteUnitPhotosUseCase,
    private readonly updateUnitPhotosUsecase: UpdateUnitPhotosUsecase,
    private readonly updateUnitAvgRateAndCountUsecase: UpdateUnitAvgRateAndCountUsecase,
    private readonly findUnitReviewsUsecase: FindUnitReviewsUsecase,
  ) {}

  async create(
    body: CreateUnitDto,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    return await this.createUnitUseCase.execute(body, currentUser);
  }

  async update(
    id: string,
    body: UpdateUnitDto,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    return await this.updateUnitUseCase.execute(id, body, currentUser);
  }

  async findAll(
    query: FindAllUnitsDto,
  ): Promise<PaginatedResult<UnitResponseDto>> {
    return await this.findAllUseCase.execute(query);
  }

  async findById(id: string): Promise<UnitResponseDto> {
    return this.findByIdUsecase.execute(id);
  }

  findAllByUser(
    query: FindAllUnitsDto,
    user: CurrentUserData,
  ): Promise<PaginatedResult<UnitResponseDto>> {
    return this.findAllByUserUseCase.execute(query, user);
  }

  async softDelete(
    unitId: string,
    currentUser: CurrentUserData,
  ): Promise<void> {
    return this.deleteUnitUsecase.execute(unitId, currentUser);
  }

  async activate(
    unitId: string,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    return this.activateUnitUsecase.execute(unitId, currentUser);
  }

  async deactivate(
    unitId: string,
    currentUser: CurrentUserData,
  ): Promise<UnitResponseDto> {
    return this.deactivateUnitUsecase.execute(unitId, currentUser);
  }

  async deleteUnitPhotos(
    id: string,
    user: CurrentUserData,
    body: DeleteUnitPhotosDto,
  ): Promise<void> {
    await this.deleteUnitPhotosUseCase.execute(id, user, body);
  }

  async updateUnitPhotos(
    id: string,
    user: CurrentUserData,
    photos: MulterFile[],
  ): Promise<UnitResponseDto> {
    return this.updateUnitPhotosUsecase.execute(id, user, photos);
  }

  async updateUnitAvgRateAndCount(
    body: UpdateUnitAvgRateAndCountDto,
    session?: ClientSession,
  ): Promise<void> {
    await this.updateUnitAvgRateAndCountUsecase.execute(body, session);
  }

  async findUnitReviews(
    unitId: string,
    query: PaginationDto,
  ): Promise<PaginatedResult<UnitReviewsDto>> {
    return this.findUnitReviewsUsecase.execute(unitId, query);
  }
}
