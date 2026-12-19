import { BaseCustomException } from './base-custome-exception.js';
import { HttpStatus } from '@nestjs/common';

export class UnprocessableEntityException extends BaseCustomException {
  status = HttpStatus.UNPROCESSABLE_ENTITY;

  constructor(message: string) {
    super(message);
  }
}
