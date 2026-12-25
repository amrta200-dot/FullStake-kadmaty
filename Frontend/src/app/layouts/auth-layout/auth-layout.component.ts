import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { AuthHeroComponent } from '../../components/auth-hero/auth-hero.component';
import { BrandComponent } from '../../components/brand/brand.component';
import { HelpDialogComponent } from '../../components/help-dialog/help-dialog.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, RouterLink, AuthHeroComponent, BrandComponent, HelpDialogComponent],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css',
})
export class AuthLayoutComponent {
  protected readonly auth = inject(AuthService);
  protected readonly year = new Date().getFullYear();
}
