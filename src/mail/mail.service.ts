import { Inject, Injectable, Logger } from '@nestjs/common';
import type { EmailAdapterInterface } from './interfaces/email-adapter.interface.js';
import { SendEmailDto } from './dtos/send-email.dto.js';
import { BadRequestException } from '../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { EMAIL_ADAPTER } from './constants/mail.constant.js';

@Injectable()
export class MailService {
  private logger = new Logger(MailService.name);

  constructor(
    @Inject(EMAIL_ADAPTER)
    private readonly emailAdapter: EmailAdapterInterface,
  ) {}

  async sendEmail(dto: SendEmailDto): Promise<void> {
    try {
      await this.emailAdapter.sendEmail(dto);
    } catch (e) {
      this.logger.error('Failed to send email', e);
      throw new BadRequestException('Failed to send email');
    }
  }
}
