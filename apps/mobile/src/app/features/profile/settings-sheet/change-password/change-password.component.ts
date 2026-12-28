import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, output, signal } from '@angular/core';
import { IonButton, IonIcon, IonInput, IonInputPasswordToggle } from '@ionic/angular';
import { AuthService } from '../../../../core/services/auth.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { ButtonLoaderComponent } from '../../../../shared/components/button-loader/button-loader.component';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

// Same minimum as the server's RegisterDto.
const MIN_PASSWORD_LENGTH = 8;

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
  imports: [
    IonButton,
    IonIcon,
    IonInput,
    IonInputPasswordToggle,
    ButtonLoaderComponent,
    TranslatePipe,
  ],
})
export class ChangePasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly i18n = inject(I18nService);

  // Lets the sheet grow so the form is visible.
  readonly expanded = output<void>();

  readonly isOpen = signal(false);
  readonly currentPassword = signal('');
  readonly newPassword = signal('');
  readonly isSaving = signal(false);
  readonly errorKey = signal<string | null>(null);
  readonly justChanged = signal(false);

  readonly canSave = computed(
    () =>
      !this.isSaving() &&
      this.currentPassword().length > 0 &&
      this.newPassword().length >= MIN_PASSWORD_LENGTH,
  );

  open(): void {
    this.justChanged.set(false);
    this.isOpen.set(true);
    this.expanded.emit();
  }

  close(): void {
    this.isOpen.set(false);
    this.currentPassword.set('');
    this.newPassword.set('');
    this.errorKey.set(null);
  }

  onCurrentInput(event: Event): void {
    this.currentPassword.set((event.target as HTMLInputElement).value);
    this.errorKey.set(null);
  }

  onNewInput(event: Event): void {
    this.newPassword.set((event.target as HTMLInputElement).value);
    this.errorKey.set(null);
  }

  errorText(): string {
    const key = this.errorKey();
    return key ? this.i18n.t(`profile.changePassword.${key}`) : '';
  }

  async save(): Promise<void> {
    if (!this.canSave()) {
      return;
    }
    if (this.currentPassword() === this.newPassword()) {
      this.errorKey.set('sameAsCurrent');
      return;
    }

    this.isSaving.set(true);
    this.errorKey.set(null);
    try {
      await this.authService.changePassword(this.currentPassword(), this.newPassword());
      this.close();
      this.justChanged.set(true);
    } catch (error) {
      const status = error instanceof HttpErrorResponse ? error.status : 0;
      this.errorKey.set(
        status === 401
          ? 'wrongCurrent'
          : status === 400
            ? 'noPassword'
            : status === 429
              ? 'tooMany'
              : 'failed',
      );
    } finally {
      this.isSaving.set(false);
    }
  }
}
