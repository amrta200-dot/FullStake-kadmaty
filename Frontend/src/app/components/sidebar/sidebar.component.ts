import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

import { ArNumberPipe } from '../../pipes/ar-number.pipe';
import { AuthService } from '../../services/auth.service';
import { MessagesService } from '../../services/messages.service';
import { SettingsService } from '../../services/settings.service';
import { ROLE_LABELS } from '../../shared/constants';
import { MENUS } from '../../shared/menus';
import { BrandComponent } from '../brand/brand.component';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, ArNumberPipe, BrandComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  host: { '[class.dark]': 'auth.isAdmin()' },
})
export class SidebarComponent {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly messages = inject(MessagesService);
  protected readonly settings = inject(SettingsService).settings;
  protected readonly roleLabels = ROLE_LABELS;
  protected readonly expanded = signal(false);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly menu = computed(() => {
    const role = this.auth.user()?.role;
    return role ? MENUS[role].filter((item) => !this.auth.isAdmin() || this.auth.can(item.permission)) : [];
  });

  /** The highlighted menu entry. A project page belongs to the projects entry. */
  protected readonly activePath = computed(() => {
    const [first, second] = this.url().split(/[?#]/)[0].split('/').filter(Boolean);
    if (first !== 'projects') return second;
    return this.auth.user()?.role === 'customer' ? 'my-projects' : 'browse';
  });

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
