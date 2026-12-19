import { Module } from '@nestjs/common';
import { MailService } from './mail.service.js';
import { NodemailerEmailAdapter } from './adapters/nodemailer-email.adapter.js';
import { EMAIL_ADAPTER } from './constants/mail.constant.js';
import { MailController } from './mail.controller.js';

@Module({
  providers: [
    MailService,
    {
      provide: EMAIL_ADAPTER,
      useClass: NodemailerEmailAdapter,
    },
  ],
  controllers: [MailController],
  exports: [MailService],
})
export class MailModule {}
