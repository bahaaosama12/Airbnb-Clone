import { Injectable } from '@nestjs/common';
import { FilesUploadService } from '../../files-upload/files-upload.service.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { DeleteUnitPhotosDto } from '../dtos/delete-unit-photos.dto.js';
import { CheckUnitAuthUseCase } from './check-unit-auth.usecase.js';
import { FindOneUseCase } from './find-one.usecase.js';
import { UnitRepository } from '../repositories/unit.repository.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class DeleteUnitPhotosUseCase {
  constructor(
    private readonly unitsRepository: UnitRepository,
    private readonly filesUploadService: FilesUploadService,
    private readonly checkUnitAuthUseCase: CheckUnitAuthUseCase,
    private readonly findOneUseCase: FindOneUseCase,
  ) {}

  async execute(
    unitId: string,
    currentUser: CurrentUserData,
    body: DeleteUnitPhotosDto,
  ): Promise<void> {
    // check auth
    const unit = await this.findOneUseCase.execute({ _id: unitId });
    this.checkUnitAuthUseCase.execute(unit.user.toString(), currentUser);

    if (!body.photos?.length)
      throw new BadRequestException('No photos provided');

    // delete from db
    // unit.photos = [url1, url2, url3]
    // body.photos = [url1, url2, url4]
    // imagesToDelete = [url1, url2]
    // result unit in db = unit.photos = [url3]
    const imagesToDelete = body.photos.filter((photo) =>
      unit.photos.includes(photo),
    );

    // update unit.photos
    await this.unitsRepository.findByIdAndUpdate(
      unitId,
      { $pull: { photos: { $in: imagesToDelete } } },
      { returnDocument: 'after' },
    );

    // delete photos
    await this.filesUploadService.deleteFileByUrl(imagesToDelete);
  }
}
