import { Injectable } from '@nestjs/common';
import { S3FileStorageService } from '../storage/s3/s3-file-storage.service.js';
import { MulterFile } from '../types/multer-file.type.js';

@Injectable()
export class UploadSingleFileUseCase {
  constructor(private readonly s3FileStorageService: S3FileStorageService) {}

  async execute(file: MulterFile): Promise<string> {
    return this.s3FileStorageService.uploadFile(file);
  }
}
