import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { AccountDeletionService } from './account-deletion.service';
import { DeleteAccountDto } from './dto/delete-account.dto';
import { UpdateOnboardingDto } from './dto/update-onboarding.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { isAdminEmail } from '../auth/admin-emails';
import type { AppConfig } from '../../config/configuration';
import { toPublicUser } from './users.mapper';
import type { PublicUser } from './users.mapper';

@UseGuards(JwtAccessGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly accountDeletionService: AccountDeletionService,
    private readonly configService: ConfigService<AppConfig, true>,
  ) {}

  @Get('me')
  me(@CurrentUser() user: PublicUser): PublicUser {
    return user;
  }

  // Lets the app hide the admin panel from everyone else.
  @Get('me/admin')
  adminStatus(@CurrentUser() user: PublicUser): { isAdmin: boolean } {
    const adminEmails = this.configService.get('adminEmails', { infer: true });
    return { isAdmin: isAdminEmail(user.email, adminEmails) };
  }

  @Patch('me/onboarding')
  async updateOnboarding(
    @CurrentUser() user: PublicUser,
    @Body() dto: UpdateOnboardingDto,
  ): Promise<PublicUser> {
    const updated = await this.usersService.updateOnboarding(user.id, dto);
    return toPublicUser(updated);
  }

  @Patch('me/profile')
  async updateProfile(
    @CurrentUser() user: PublicUser,
    @Body() dto: UpdateProfileDto,
  ): Promise<PublicUser> {
    const updated = await this.usersService.updateProfile(user.id, dto);
    return toPublicUser(updated);
  }

  @Delete('me')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteAccount(
    @CurrentUser() user: PublicUser,
    @Body() dto: DeleteAccountDto,
  ): Promise<void> {
    await this.accountDeletionService.deleteAccount(user.id, dto.confirmEmail);
  }
}
