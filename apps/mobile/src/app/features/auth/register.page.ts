import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonInput, IonInputPasswordToggle, IonButton, IonIcon } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';
import { I18nService } from '../../core/services/i18n.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { ButtonLoaderComponent } from '../../shared/components/button-loader/button-loader.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./auth.shared.scss'],
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonContent,
    IonInput,
    IonInputPasswordToggle,
    IonButton,
    IonIcon,
    TranslatePipe,
    ButtonLoaderComponent,
  ],
})
export class RegisterPage {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  async submit(): Promise<void> {
    if (this.form.invalid || this.isSubmitting()) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    try {
      await this.authService.register(this.form.getRawValue());
      await this.router.navigateByUrl('/onboarding');
    } catch (error) {
      this.errorMessage.set(
        this.i18n.t(
          error instanceof HttpErrorResponse && error.status === 409
            ? 'auth.register.errors.emailTaken'
            : 'auth.register.errors.createFailed',
        ),
      );
    } finally {
      this.isSubmitting.set(false);
    }
  }

  // Opens the system browser; DeepLinkService picks up the session once
  // GitHub redirects back to the app, so there's nothing to await here.
  async continueWithGithub(): Promise<void> {
    await this.authService.loginWithGithub();
  }
}
