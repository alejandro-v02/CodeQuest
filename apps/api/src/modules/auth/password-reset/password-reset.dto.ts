import { IsEmail, IsString, Length, Matches } from 'class-validator';

export class ForgotPasswordDto {
  @IsEmail()
  email: string;
}

export class ResetPasswordDto {
  @IsEmail()
  email: string;

  @Matches(/^\d{6}$/, { message: 'El código son 6 dígitos.' })
  code: string;

  // Same limits as RegisterDto.
  @IsString()
  @Length(8, 128)
  password: string;
}
