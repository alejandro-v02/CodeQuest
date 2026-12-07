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
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { AccountDeletionService } from './account-deletion.service';
import { DeleteAccountDto } from './dto/delete-account.dto';
import { UpdateOnboardingDto } from './dto/update-onboarding.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { toPublicUser } from './users.mapper';
import type { PublicUser } from './users.mapper';

@UseGuards(JwtAccessGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly accountDeletionService: AccountDeletionService,
  ) {}

  @Get('me')
  me(@CurrentUser() user: PublicUser): PublicUser {
    return user;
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
