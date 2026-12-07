import { Component, computed, inject, output, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonIcon } from '@ionic/angular';
import { AuthService } from '../../../../core/services/auth.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { NotificationsService } from '../../../../core/services/notifications.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';

// Two steps on purpose: the first button only reveals the form, and the
// account is erased once the user types their own email.
@Component({
  selector: 'app-delete-account',
  templateUrl: './delete-account.component.html',
  styleUrls: ['./delete-account.component.scss'],
  imports: [IonButton, IonIcon, TranslatePipe],
})
export class DeleteAccountComponent {
  private readonly authService = inject(AuthService);
  private readonly notificationsService = inject(NotificationsService);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);

  // Lets the sheet grow so the form is visible.
  readonly expanded = output<void>();
  readonly deleted = output<void>();

  readonly isConfirming = signal(false);
  readonly typedEmail = signal('');
  readonly isDeleting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly email = computed(() => this.authService.currentUser()?.email ?? '');
  readonly canDelete = computed(
    () =>
      !this.isDeleting() &&
      this.typedEmail().trim().toLowerCase() === this.email().toLowerCase(),
  );

  confirmLabel(): string {
    return this.i18n.t('profile.deleteAccount.confirmLabel').replace('{email}', this.email());
  }

  start(): void {
    this.isConfirming.set(true);
    this.expanded.emit();
  }

  cancel(): void {
    this.isConfirming.set(false);
    this.typedEmail.set('');
    this.errorMessage.set(null);
  }

  onInput(event: Event): void {
    this.typedEmail.set((event.target as HTMLInputElement).value);
  }

  async confirm(): Promise<void> {
    if (!this.canDelete()) {
      return;
    }

    this.isDeleting.set(true);
    this.errorMessage.set(null);
    try {
      await this.authService.deleteAccount(this.typedEmail().trim());
    } catch {
      this.errorMessage.set(this.i18n.t('profile.deleteAccount.error'));
      this.isDeleting.set(false);
      return;
    }

    // The account is already gone: failing to cancel the reminder (e.g. on
    // web) must not keep the user on this screen.
    await this.notificationsService.disableDailyReminder().catch(() => undefined);
    this.deleted.emit();
    await this.router.navigateByUrl('/auth/login');
  }
}
