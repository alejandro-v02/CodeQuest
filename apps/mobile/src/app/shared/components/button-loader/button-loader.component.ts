import { Component } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

// In-button version of app-loading-wave: the same hexagons, drawn with the
// button's own text color so they read on solid and outline buttons alike.
@Component({
  selector: 'app-button-loader',
  templateUrl: './button-loader.component.html',
  styleUrls: ['./button-loader.component.scss'],
  imports: [TranslatePipe],
})
export class ButtonLoaderComponent {}
