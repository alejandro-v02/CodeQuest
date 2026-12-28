import { IsString, Length } from 'class-validator';

export class ChangePasswordDto {
  @IsString()
  @Length(1, 128)
  currentPassword: string;

  // Same limits as RegisterDto.
  @IsString()
  @Length(8, 128)
  newPassword: string;
}
