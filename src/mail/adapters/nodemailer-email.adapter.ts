import { Injectable } from '@nestjs/common';
import { EmailAdapterInterface } from '../interfaces/email-adapter.interface.js';
import { SendEmailDto } from '../dtos/send-email.dto.js';
import nodemailer from 'nodemailer';
import {
  EnvironmentInterface,
  ISmtp,
} from '../../common/configuration/enviroment.interface.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NodemailerEmailAdapter implements EmailAdapterInterface {
  private readonly transporter: nodemailer.Transporter;

  constructor(
    private readonly configService: ConfigService<EnvironmentInterface>,
  ) {
    const smtp = this.configService.getOrThrow<ISmtp>('smtp');
    this.transporter = nodemailer.createTransport(smtp);
  }

  async sendEmail(dto: SendEmailDto): Promise<void> {
    await this.transporter.sendMail({
      from: 'support@airbnb.com',
      to: dto.to,
      subject: dto.subject,
      text: dto.text,
    });
  }
}
