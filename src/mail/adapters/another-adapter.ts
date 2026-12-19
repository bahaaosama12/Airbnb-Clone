import { EmailAdapterInterface } from '../interfaces/email-adapter.interface.js';
import { Injectable } from '@nestjs/common';
import { SendEmailDto } from '../dtos/send-email.dto.js';

@Injectable()
export class AnotherAdapter implements EmailAdapterInterface {
  async sendEmail(dto: SendEmailDto): Promise<void> {
    // another implementation for sending email
  }
}
