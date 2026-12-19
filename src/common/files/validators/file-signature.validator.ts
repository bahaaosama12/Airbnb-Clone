import { FileValidator } from '@nestjs/common/pipes/file/file-validator.interface';
import { filetypemime } from 'magic-bytes.js';
import { MulterFile } from '../../../files-upload/types/multer-file.type.js';

export class FileSignatureValidator extends FileValidator {
  constructor() {
    super({});
  }
  buildErrorMessage(): string {
    return 'validation failed (file type does not match file signature)';
  }

  isValid(file: MulterFile): boolean {
    // validate file signature
    const filesSignatures = filetypemime(file.buffer);

    if (!filesSignatures.length) return false;

    const isMatch = filesSignatures.includes(file.mimetype);
    if (!isMatch) return false;

    return true;
  }
}
