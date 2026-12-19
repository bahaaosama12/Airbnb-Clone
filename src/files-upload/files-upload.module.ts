import { Module } from '@nestjs/common';
import { FilesUploadService } from './files-upload.service.js';
import { UploadSingleFileUseCase } from './usecases/upload-single-file.usecase.js';
import { UploadMultipleFilesUseCase } from './usecases/upload-multiple-files.usecase.js';
import { DeleteFileByUrlUseCase } from './usecases/delete-file-by-url.usecase.js';
import { S3FileStorageService } from './storage/s3/s3-file-storage.service.js';

@Module({
  providers: [
    FilesUploadService,
    UploadSingleFileUseCase,
    UploadMultipleFilesUseCase,
    DeleteFileByUrlUseCase,
    S3FileStorageService,
  ],
  exports: [FilesUploadService],
})
export class FilesUploadModule {}
