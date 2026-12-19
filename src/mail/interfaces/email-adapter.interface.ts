import { SendEmailDto } from '../dtos/send-email.dto.js';

export interface EmailAdapterInterface {
  sendEmail(dto: SendEmailDto): Promise<void>;
}
