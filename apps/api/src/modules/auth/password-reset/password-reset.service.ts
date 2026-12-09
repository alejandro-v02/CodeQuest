import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { IsNull, Repository } from 'typeorm';
import type { AppConfig } from '../../../config/configuration';
import { MailService } from '../../mail/mail.service';
import { UsersService } from '../../users/users.service';
import {
  CODE_TTL_MS,
  MAX_ATTEMPTS,
  RESEND_COOLDOWN_MS,
  generateCode,
  hashCode,
  hashesMatch,
  normalizeEmail,
} from '../instructor/instructor-code.rules';
import { PasswordResetCode } from './password-reset-code.entity';

const INVALID_CODE_MESSAGE = 'Código inválido o vencido.';

@Injectable()
export class PasswordResetService {
  private readonly logger = new Logger(PasswordResetService.name);

  constructor(
    @InjectRepository(PasswordResetCode)
    private readonly codeRepo: Repository<PasswordResetCode>,
    private readonly usersService: UsersService,
    private readonly mailService: MailService,
    private readonly configService: ConfigService<AppConfig, true>,
  ) {}

  // Always resolves the same way, whether or not the account exists, so this
  // can't be used to find out who is registered.
  async requestCode(rawEmail: string): Promise<void> {
    const email = normalizeEmail(rawEmail);
    const user = await this.usersService.findByEmailInsensitive(email);
    if (!user) {
      return;
    }

    const latest = await this.codeRepo.findOne({
      where: { email },
      order: { createdAt: 'DESC' },
    });
    if (
      latest &&
      Date.now() - latest.createdAt.getTime() < RESEND_COOLDOWN_MS
    ) {
      return;
    }

    const code = generateCode();
    const record = await this.codeRepo.save(
      this.codeRepo.create({
        email,
        codeHash: hashCode(email, code, this.secret()),
        expiresAt: new Date(Date.now() + CODE_TTL_MS),
      }),
    );

    // Not awaited: the time SMTP takes would reveal that the account exists.
    void this.mailService
      .sendPasswordResetCode(user.email, code, CODE_TTL_MS / 60_000)
      .catch(async (error: unknown) => {
        this.logger.error(`Reset code not delivered: ${String(error)}`);
        // An undelivered code shouldn't start the resend cooldown.
        await this.codeRepo.delete({ id: record.id });
      });
  }

  async resetPassword(
    rawEmail: string,
    code: string,
    password: string,
  ): Promise<void> {
    const email = normalizeEmail(rawEmail);

    const record = await this.codeRepo.findOne({
      where: { email, consumedAt: IsNull() },
      order: { createdAt: 'DESC' },
    });
    if (
      !record ||
      record.expiresAt.getTime() < Date.now() ||
      record.attempts >= MAX_ATTEMPTS
    ) {
      throw new BadRequestException(INVALID_CODE_MESSAGE);
    }

    if (!hashesMatch(record.codeHash, hashCode(email, code, this.secret()))) {
      await this.codeRepo.increment({ id: record.id }, 'attempts', 1);
      throw new BadRequestException(INVALID_CODE_MESSAGE);
    }

    // Atomic claim: the same code can't be spent twice.
    const claimed = await this.codeRepo.update(
      { id: record.id, consumedAt: IsNull() },
      { consumedAt: new Date() },
    );
    const user = await this.usersService.findByEmailInsensitive(email);
    if (claimed.affected !== 1 || !user) {
      throw new BadRequestException(INVALID_CODE_MESSAGE);
    }

    await this.usersService.setPasswordHash(
      user.id,
      await argon2.hash(password),
    );
  }

  private secret(): string {
    return this.configService.get('jwt', { infer: true }).accessSecret;
  }
}
