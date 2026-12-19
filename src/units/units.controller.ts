import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { UnitsService } from './units.service.js';
import { CreateUnitDto } from './dtos/create-unit.dto.js';
import {
  CurrentAccount,
  Principal,
} from '../auth/decorators/current-account.decorator.js';
import { Roles } from '../common/constants/index.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { UnitResponseDto } from './dtos/unit-response.dto.js';
import { UpdateUnitDto } from './dtos/update-unit.dto.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { FindAllUnitsDto } from './dtos/find-all-units.dto.js';
import { MaxFileCount } from '../common/files/constants/file-count.constants.js';
import { FilesInterceptor } from '@nestjs/platform-express';
import { createParseFilePipe } from '../common/files/files-validation-factory.js';
import { FilesUploadService } from '../files-upload/files-upload.service.js';
import { MulterFile } from '../files-upload/types/multer-file.type.js';
import { DeleteUnitPhotosDto } from './dtos/delete-unit-photos.dto.js';
import { UnitReviewsDto } from './dtos/unit-reviews.dto.js';
import { PaginationDto } from '../common/data-access/dto/pagination.dto.js';

@Controller('units')
export class UnitsController {
  constructor(
    private readonly unitsService: UnitsService,
    private readonly filesUploadService: FilesUploadService,
  ) {}

  @Authorize(Roles.USER)
  @Post()
  @UseInterceptors(FilesInterceptor('photos', MaxFileCount.UNITS_IMAGES))
  async create(
    @UploadedFiles(createParseFilePipe('2MB', ['png', 'jpeg', 'jpg']))
    photos: MulterFile[],
    @Body() body: CreateUnitDto,
    @CurrentAccount() principal: Principal,
  ) {
    body.photos = await this.filesUploadService.uploadMultipleFiles(photos);

    return await this.unitsService.create(body, principal.user);
  }

  @Authorize(Roles.USER)
  @Patch('/:id')
  async update(
    @Param('id') id: string,
    @Body() body: UpdateUnitDto,
    @CurrentAccount() principal: Principal,
  ): Promise<UnitResponseDto> {
    return this.unitsService.update(id, body, principal.user);
  }

  @Public()
  @Get()
  async findAll(
    @Query() query: FindAllUnitsDto,
  ): Promise<PaginatedResult<UnitResponseDto>> {
    return this.unitsService.findAll(query);
  }

  @Authorize(Roles.USER)
  @Get('/me')
  async findAllByUser(
    @Query() query: FindAllUnitsDto,
    @CurrentAccount() principal: Principal,
  ): Promise<PaginatedResult<UnitResponseDto>> {
    return this.unitsService.findAllByUser(query, principal.user);
  }

  @Public()
  @Get('/:id')
  async findById(@Param('id') id: string): Promise<UnitResponseDto> {
    return this.unitsService.findById(id);
  }

  @Authorize(Roles.USER)
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('id') id: string,
    @CurrentAccount() principal: Principal,
  ): Promise<void> {
    return this.unitsService.softDelete(id, principal.user);
  }

  @Authorize(Roles.USER)
  @Patch('/:id/activate')
  async activate(
    @Param('id') id: string,
    @CurrentAccount() principal: Principal,
  ): Promise<UnitResponseDto> {
    return this.unitsService.activate(id, principal.user);
  }

  @Authorize(Roles.USER)
  @Patch('/:id/deactivate')
  async deactivate(
    @Param('id') id: string,
    @CurrentAccount() principal: Principal,
  ): Promise<UnitResponseDto> {
    return this.unitsService.deactivate(id, principal.user);
  }

  @Authorize(Roles.USER)
  @Delete('/:id/photos')
  async deletePhotos(
    @Param('id') id: string,
    @CurrentAccount() principal: Principal,
    @Body() body: DeleteUnitPhotosDto,
  ): Promise<void> {
    return this.unitsService.deleteUnitPhotos(id, principal.user, body);
  }

  @Authorize(Roles.USER)
  @Patch('/:id/photos')
  @UseInterceptors(FilesInterceptor('photos', MaxFileCount.UNITS_IMAGES))
  async updatePhotos(
    @UploadedFiles(createParseFilePipe('2MB', ['png', 'jpeg', 'jpg']))
    photos: MulterFile[],
    @Param('id') id: string,
    @CurrentAccount() principal: Principal,
  ): Promise<UnitResponseDto> {
    // we need check current user auth first before update
    // body.photos = await this.filesUploadService.uploadMultipleFiles(photos);
    return this.unitsService.updateUnitPhotos(id, principal.user, photos);
  }

  @Public()
  @Get('/:id/reviews')
  async findUnitReviews(
    @Param('id') id: string,
    @Query() query: PaginationDto,
  ): Promise<PaginatedResult<UnitReviewsDto>> {
    return this.unitsService.findUnitReviews(id, query);
  }
}
