import { Injectable } from '@nestjs/common';
import { UploadSingleFileUseCase } from './usecases/upload-single-file.usecase.js';
import { UploadMultipleFilesUseCase } from './usecases/upload-multiple-files.usecase.js';
import { DeleteFileByUrlUseCase } from './usecases/delete-file-by-url.usecase.js';
import { MulterFile } from './types/multer-file.type.js';

@Injectable()
export class FilesUploadService {
  constructor(
    private readonly uploadSingleFileUseCase: UploadSingleFileUseCase,
    private readonly uploadMultipleFilesUseCase: UploadMultipleFilesUseCase,
    private readonly deleteFileByUrlUseCase: DeleteFileByUrlUseCase,
  ) {}

  async uploadSingleFile(file: MulterFile): Promise<string> {
    return this.uploadSingleFileUseCase.execute(file);
  }

  async uploadMultipleFiles(files: MulterFile[]): Promise<string[]> {
    return this.uploadMultipleFilesUseCase.execute(files);
  }

  async deleteFileByUrl(url: string | string[]): Promise<void> {
    return this.deleteFileByUrlUseCase.execute(url);
  }
}
