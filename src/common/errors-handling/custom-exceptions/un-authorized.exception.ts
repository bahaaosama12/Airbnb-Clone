import { BaseCustomException } from './base-custome-exception.js';
import { HttpStatus } from '@nestjs/common';

export class UnAuthorizedException extends BaseCustomException {
  status = HttpStatus.UNAUTHORIZED;

  constructor(message: string) {
    super(message);
  }
}
