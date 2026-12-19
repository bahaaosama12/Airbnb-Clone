import { Injectable } from '@nestjs/common';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { UpdateUnitPhotosDto } from '../dtos/update-unit-photos.dto.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { UnitRepository } from '../repositories/unit.repository.js';
import { CheckUnitAuthUseCase } from './check-unit-auth.usecase.js';
import { FindOneUseCase } from './find-one.usecase.js';
import { FilesUploadService } from '../../files-upload/files-upload.service.js';
import { plainToInstance } from 'class-transformer';
import { MulterFile } from '../../files-upload/types/multer-file.type.js';

@Injectable()
export class UpdateUnitPhotosUsecase {
  constructor(
    private readonly unitRepository: UnitRepository,
    private readonly checkUnitAuthUseCase: CheckUnitAuthUseCase,
    private readonly findOneUseCase: FindOneUseCase,
    private readonly filesUploadService: FilesUploadService,
  ) {}

  async execute(
    id: string,
    currentUser: CurrentUserData,
    photos: MulterFile[],
  ): Promise<UnitResponseDto> {
    const body: UpdateUnitPhotosDto = {};
    // 1) check auth
    const unit = await this.findOneUseCase.execute({ _id: id });
    this.checkUnitAuthUseCase.execute(unit.user.toString(), currentUser);

    // 2) upload new photos
    body.photos = await this.filesUploadService.uploadMultipleFiles(photos);

    // 3) update unit with new photos
    // $addToSet operator adds a value to an array unless the value is already present
    // unit.photos = [url1, url2]
    // body.photos = [url1, url3]
    // result = [url1, url2, url3]
    const updatedUnit = await this.unitRepository.findByIdAndUpdate(
      id,
      { $addToSet: { photos: { $each: body.photos } } },
      { returnDocument: 'after', lean: true },
    );

    return plainToInstance(UnitResponseDto, updatedUnit);
  }
}
