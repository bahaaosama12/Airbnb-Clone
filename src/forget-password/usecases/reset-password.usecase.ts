import { Injectable } from '@nestjs/common';
import { ForgetPasswordRepository } from '../repositories/forget-password.repository.js';
import { ResetPasswordDto } from '../dtos/reset-password.dto.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { InjectConnection } from '@nestjs/mongoose';
import type { Connection } from 'mongoose';
import { UsersService } from '../../users/users.service.js';
import bcrypt from 'bcryptjs';
import { RefreshTokenRepository } from '../../auth/repository/refresh-token.repository.js';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    @InjectConnection() private readonly connection: Connection,
    private readonly repository: ForgetPasswordRepository,
    private readonly usersService: UsersService,
    private readonly refreshTokens: RefreshTokenRepository,
  ) {}

  async execute(body: ResetPasswordDto): Promise<void> {
    const filter = {
      email: body.email, code: body.code, isVerified: true, expiresAt: { $gt: new Date() },
    };
    const verifiedCode = await this.repository.findOne(filter);
    const user = await this.usersService.findOne({ email: body.email });
    if (!verifiedCode || !user) throw new BadRequestException('Invalid or expired verified code');
    const hashedPassword = await bcrypt.hash(body.newPassword, 10);
    const session = await this.connection.startSession();
    try {
      await session.withTransaction(async () => {
        const verified = await this.repository.findOneAndDelete({
          email: body.email, code: body.code, isVerified: true, expiresAt: { $gt: new Date() },
        }, { session });
        if (!verified) throw new BadRequestException('Invalid or expired verified code');
        await this.usersService.updateUserRaw({ email: body.email }, { password: hashedPassword }, session);
        await this.refreshTokens.deleteMany({ userId: user._id }, { session });
      });
    } finally {
      await session.endSession();
    }
  }
}
