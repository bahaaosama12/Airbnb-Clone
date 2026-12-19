import { Injectable } from '@nestjs/common';
import { UploadSingleFileUseCase } from './upload-single-file.usecase.js';
import { MulterFile } from '../types/multer-file.type.js';

@Injectable()
export class UploadMultipleFilesUseCase {
  constructor(
    private readonly uploadSingleFileUseCase: UploadSingleFileUseCase,
  ) {}

  async execute(files: MulterFile[]): Promise<string[]> {
    return Promise.all(
      files.map((file) => this.uploadSingleFileUseCase.execute(file)),
    );
  }
}
