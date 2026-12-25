import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-brand',
  imports: [RouterLink],
  templateUrl: './brand.component.html',
  styleUrl: './brand.component.css',
})
export class BrandComponent {
  readonly large = input(false);
  protected readonly settings = inject(SettingsService).settings;
}
