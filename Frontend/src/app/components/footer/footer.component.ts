import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SettingsService } from '../../services/settings.service';
import { BrandComponent } from '../brand/brand.component';
import { PUBLIC_LINKS } from '../navbar/navbar.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, BrandComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected readonly settings = inject(SettingsService).settings;
  protected readonly links = PUBLIC_LINKS.slice(1);
  protected readonly year = new Date().getFullYear();
}
