import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonInput, IonInputPasswordToggle } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';
import { I18nService } from '../../core/services/i18n.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { ButtonLoaderComponent } from '../../shared/components/button-loader/button-loader.component';

const CODE_LENGTH = 6;
// Match the server's rules: RegisterDto and the resend cooldown.
const MIN_PASSWORD_LENGTH = 8;
const RESEND_SECONDS = 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./auth.shared.scss'],
  imports: [
    RouterLink,
    IonContent,
    IonInput,
    IonInputPasswordToggle,
    IonButton,
    TranslatePipe,
    ButtonLoaderComponent,
  ],
})
export class ForgotPasswordPage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);

  readonly step = signal<'email' | 'code'>('email');
  readonly email = signal('');
  readonly code = signal('');
  readonly password = signal('');
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly resendIn = signal(0);

  readonly canSendCode = computed(() => EMAIL_PATTERN.test(this.email().trim()));
  readonly canReset = computed(
    () => this.code().length === CODE_LENGTH && this.password().length >= MIN_PASSWORD_LENGTH,
  );

  private timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTimer());
  }

  onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
    this.errorMessage.set(null);
  }

  onCodeInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digits = input.value.replace(/\D/g, '').slice(0, CODE_LENGTH);
    // The native field must be rewritten too, or non-digits would stay visible.
    input.value = digits;
    this.code.set(digits);
    this.errorMessage.set(null);
  }

  onPasswordInput(event: Event): void {
    this.password.set((event.target as HTMLInputElement).value);
    this.errorMessage.set(null);
  }

  async sendCode(): Promise<void> {
    if (!this.canSendCode() || this.isSubmitting() || this.resendIn() > 0) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);
    try {
      await this.authService.requestPasswordReset(this.email().trim());
      this.code.set('');
      this.step.set('code');
      this.startResendCountdown();
    } catch (error) {
      this.errorMessage.set(this.messageFor(error));
    } finally {
      this.isSubmitting.set(false);
    }
  }

  async reset(): Promise<void> {
    if (!this.canReset() || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);
    const email = this.email().trim();
    try {
      await this.authService.resetPassword(email, this.code(), this.password());
    } catch (error) {
      this.errorMessage.set(this.messageFor(error));
      this.isSubmitting.set(false);
      return;
    }

    // Sign in right away. If that fails the password did change, so the login
    // screen is the right place to land.
    try {
      await this.authService.login({ email, password: this.password() });
      await this.router.navigateByUrl('/tabs/home');
    } catch {
      await this.router.navigateByUrl('/auth/login');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  codeSubtitle(): string {
    return this.i18n.t('auth.forgot.codeSubtitle').replace('{email}', this.email().trim());
  }

  resendLabel(): string {
    return this.resendIn() > 0
      ? this.i18n.t('auth.instructor.resendIn').replace('{s}', String(this.resendIn()))
      : this.i18n.t('auth.instructor.resend');
  }

  changeEmail(): void {
    this.step.set('email');
    this.code.set('');
    this.errorMessage.set(null);
    this.stopTimer();
    this.resendIn.set(0);
  }

  private messageFor(error: unknown): string {
    const status = error instanceof HttpErrorResponse ? error.status : 0;
    const key =
      status === 429 ? 'tooMany' : status === 400 && this.step() === 'code' ? 'invalidCode' : 'failed';
    return this.i18n.t(`auth.forgot.${key}`);
  }

  private startResendCountdown(): void {
    this.stopTimer();
    this.resendIn.set(RESEND_SECONDS);
    this.timer = setInterval(() => {
      const next = this.resendIn() - 1;
      this.resendIn.set(Math.max(0, next));
      if (next <= 0) {
        this.stopTimer();
      }
    }, 1000);
  }

  private stopTimer(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
