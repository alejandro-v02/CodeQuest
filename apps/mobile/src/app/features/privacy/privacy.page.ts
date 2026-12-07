import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

// In-app copy of docs/politica-de-privacidad.md. Open to guests too, so it can
// be read before creating an account.
@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.page.html',
  styleUrls: ['./privacy.page.scss'],
  imports: [IonContent, PageHeaderComponent, TranslatePipe],
})
export class PrivacyPage {
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  readonly sections = ['data', 'use', 'share', 'visible', 'keep', 'rights', 'minors'];

  goBack(): void {
    // Opened directly (no history): there is nothing to go back to.
    if (this.router.lastSuccessfulNavigation()?.previousNavigation) {
      this.location.back();
    } else {
      void this.router.navigateByUrl('/');
    }
  }
}
