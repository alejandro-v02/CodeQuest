import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ForgotPasswordDto, ResetPasswordDto } from './password-reset.dto';
import { PasswordResetService } from './password-reset.service';

const REQUEST_THROTTLE = { default: { limit: 3, ttl: 60_000 } };
const RESET_THROTTLE = { default: { limit: 5, ttl: 60_000 } };

@Controller('auth/password')
export class PasswordResetController {
  constructor(private readonly passwordResetService: PasswordResetService) {}

  @Throttle(REQUEST_THROTTLE)
  @Post('forgot')
  @HttpCode(HttpStatus.NO_CONTENT)
  forgot(@Body() dto: ForgotPasswordDto): Promise<void> {
    return this.passwordResetService.requestCode(dto.email);
  }

  @Throttle(RESET_THROTTLE)
  @Post('reset')
  @HttpCode(HttpStatus.NO_CONTENT)
  reset(@Body() dto: ResetPasswordDto): Promise<void> {
    return this.passwordResetService.resetPassword(
      dto.email,
      dto.code,
      dto.password,
    );
  }
}
