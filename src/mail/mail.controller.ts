import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MailService } from './mail.service.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { Roles } from '../common/constants/index.js';
import { SendEmailDto } from './dtos/send-email.dto.js';
import { API_TAGS } from '../common/swagger/index.js';
import { SendEmailSwagger } from './swagger/index.js';

@ApiTags(API_TAGS.MAIL)
@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @SendEmailSwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Post('/send')
  async sendEmail(@Body() dto: SendEmailDto): Promise<void> {
    await this.mailService.sendEmail(dto);
  }
}
