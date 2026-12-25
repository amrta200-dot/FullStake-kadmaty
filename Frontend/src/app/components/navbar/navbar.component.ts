import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthFlowService } from '../../services/auth-flow.service';
import { AuthService } from '../../services/auth.service';
import { BrandComponent } from '../brand/brand.component';

export const PUBLIC_LINKS = [
  { label: 'الرئيسية', path: '/home' },
  { label: 'تصفّح الخدمات', path: '/services' },
  { label: 'المشاريع', path: '/projects' },
  { label: 'كيف تعمل؟', path: '/how' },
];

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, BrandComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  protected readonly auth = inject(AuthService);
  private readonly flow = inject(AuthFlowService);
  private readonly router = inject(Router);
  protected readonly links = PUBLIC_LINKS;

  protected register(): void {
    this.flow.startRegistration();
    this.router.navigate(['/auth/register']);
  }
}
