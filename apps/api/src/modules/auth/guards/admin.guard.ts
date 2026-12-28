import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AppConfig } from '../../../config/configuration';
import type { PublicUser } from '../../users/users.mapper';
import { isAdminEmail } from '../admin-emails';

// Admins are the emails listed in ADMIN_EMAILS (see isAdminEmail). Always used after JwtAccessGuard, which puts the
// user on the request; with no emails configured nobody gets through.
@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly configService: ConfigService<AppConfig, true>) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{ user?: PublicUser }>();
    const email = request.user?.email;
    const adminEmails = this.configService.get('adminEmails', {
      infer: true,
    });

    if (!isAdminEmail(email, adminEmails)) {
      throw new ForbiddenException('Solo administradores.');
    }
    return true;
  }
}
