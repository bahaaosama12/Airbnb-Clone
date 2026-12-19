import { Body, Controller, Post } from '@nestjs/common';
import { MailService } from './mail.service.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { Roles } from '../common/constants/index.js';
import { SendEmailDto } from './dtos/send-email.dto.js';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @Authorize(Roles.SYSTEM_ADMIN)
  @Post('/send')
  async sendEmail(@Body() dto: SendEmailDto): Promise<void> {
    await this.mailService.sendEmail(dto);
  }
}
